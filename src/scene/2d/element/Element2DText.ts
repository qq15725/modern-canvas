import type { Fonts } from 'modern-font'
import type {
  NormalizedFill,
  NormalizedOutline,
  NormalizedText,
  TextContent,
  Text as TextProperties,
} from 'modern-idoc'
import type { MeasureResult } from 'modern-text'
import type { RectangleLike } from '../../../core'
import type { CanvasContext, TransformVertex } from '../../main'
import type { Texture2D } from '../../resources'
import type { Element2D } from './Element2D'
import { isNone, normalizeFill, normalizeText, normalizeTextContent, property } from 'modern-idoc'
import { BoundingBox, Transform2D } from 'modern-path2d'
import { Character, Text } from 'modern-text'
import { assets } from '../../../asset'
import { CoreObject, createHTMLCanvas, markRaw } from '../../../core'
import { CanvasTexture, GradientTexture, sharedGlyphAtlas } from '../../resources'
import { getFillDrawOptions } from './utils'

export type TextDrawMode = 'auto' | 'texture' | 'path'

// 文字栅格像素密度（2 倍超采样，保证常规文字清晰；缩小靠 mipmap）。
const DEFAULT_TEXT_PIXEL_RATIO = 2

// 整段栅格路径的硬像素预算：16M RGBA 像素约占 64 MiB Canvas backing store。
// 超大文字优先转 path；必须保留栅格效果时降低 pixelRatio，保证尺寸再大也不会无上限申请内存。
const MAX_TEXT_RASTER_PIXELS = 16 * 1024 * 1024

// 纹理尺寸安全余量：夹到 GPU 上限时留几像素，避免 ceil 后正好触达上限导致纹理异常/黑块。
const TEXTURE_SIZE_MARGIN = 64

// 懒查一次 GPU 的 MAX_TEXTURE_SIZE 并缓存（同 GPU 恒定）。文字纹理的设备尺寸
// （逻辑尺寸 × pixelRatio）不能超过它，否则整张纹理上传失败、大文本直接渲染不出来。
// 无 WebGL 环境回退到保守值。
let _maxTextureSize = 0
function getMaxTextureSize(): number {
  if (_maxTextureSize) {
    return _maxTextureSize
  }
  try {
    const canvas = createHTMLCanvas() as HTMLCanvasElement
    const gl = (canvas.getContext('webgl2') || canvas.getContext('webgl')) as WebGLRenderingContext | null
    _maxTextureSize = (gl && gl.getParameter(gl.MAX_TEXTURE_SIZE)) || 4096
  }
  catch {
    _maxTextureSize = 4096
  }
  return _maxTextureSize
}

export class Element2DText extends CoreObject implements NormalizedText {
  @property({ fallback: true }) declare enabled: NormalizedText['enabled']
  @property({ fallback: () => [] }) declare content: NormalizedText['content']
  @property({ alias: '_parent.style.json' }) declare style: NormalizedText['style']
  @property() declare effects: NormalizedText['effects']
  @property() declare fill: NormalizedText['fill']
  @property() declare outline: NormalizedText['outline']
  @property() declare deformation: NormalizedText['deformation']
  @property({ alias: 'base.measureDom' }) declare measureDom: HTMLElement
  @property({ alias: 'base.fonts' }) declare fonts: Fonts
  @property({ fallback: 'auto' }) declare drawMode: TextDrawMode

  readonly base: Text

  get textContent(): string { return this._textContent }
  set textContent(val) { this.setContent(val) }

  protected _textContent = ''
  protected _autoDrawMode?: TextDrawMode // TODO
  protected _atlasEligible = false
  protected _textureStale = true
  protected _texture = new CanvasTexture({
    mipmap: true,
  })

  // 超大文字分块平铺：单张纹理超 GPU 上限时，把文字按上限切成若干块、每块满分辨率栅格，
  // 绘制时逐块贴到各自子矩形 → 任意大小都清晰（不再夹小 pixelRatio 导致糊/黑块）。
  // 为空时走单纹理(_texture)路径。tile.{x,y,w,h} 为该块在 boundingBox 内的逻辑矩形。
  protected _tiles: { texture: CanvasTexture, x: number, y: number, w: number, h: number }[] = []

  protected _textureMap = new Map<string, {
    texture: Texture2D | undefined
    box: RectangleLike
  }>()

  protected _ownedTextureMap = new Map<string, Texture2D>()

  protected _textureMapVersion = 0

  constructor(
    protected _parent: Element2D,
  ) {
    super()

    // 文本排版实例挂载大量字形 path 数据，是渲染资源而非视图数据：创建即 markRaw，
    // 使其不被宿主响应式系统深度代理（否则代理海量 path 会带来严重的响应式开销）。
    this.base = markRaw(new Text())
    this.base.setPropertyAccessor(this)
  }

  override setProperties(properties?: TextProperties): this {
    return super.setProperties(
      isNone(properties)
        ? undefined
        : normalizeText(properties),
    )
  }

  protected override _updateProperty(key: string, value: any, oldValue: any): void {
    super._updateProperty(key, value, oldValue)

    switch (key) {
      case 'enabled':
        this._parent.requestDraw()
        break
      case 'effects':
      case 'measureDom':
      case 'fonts':
        this.load()
        break
      case 'fill':
      case 'outline':
      case 'content':
      case 'deformation':
        this.load().then(() => {
          this._updateTextureMap()
        })
        break
    }

    switch (key) {
      case 'content':
        this._textContent = this.getStringContent()
        break
    }
  }

  async load(): Promise<void> {
    await assets.awaitBy(async () => {
      await this.base.load()
      this.update()
    })
  }

  update(): void {
    this.base.fonts = this.base.fonts ?? this._parent.tree?.fonts
    this.base.update()
    // 渲染范围（base.boundingBox：变形/溢出/超大字形）可能超出布局框 size；超出时通知父元素
    // 并入重算 aabb，否则选框只裹住布局框、露在外面的部分选不中。变形改的是内容不是 transform，
    // 不会自动触发 aabb 重算，故在此显式判定。
    const rbb = this.base.boundingBox
    const psize = this._parent.size
    if (rbb && (rbb.left < 0 || rbb.top < 0 || rbb.left + rbb.width > psize.width || rbb.top + rbb.height > psize.height)) {
      this._parent.updateContentAabb()
    }
    // glyph atlas 路径：纯色实心字形走逐字 quad 批渲染，跳过整段栅格化（编辑/缩放/resize
    // 不再每次重栅整篇）。slot 在 draw() 时按需栅格化、跨元素复用。
    this._atlasEligible = this._computeAtlasEligible()
    this._textureStale = true
    if (this._atlasEligible || !this.useTextureDraw()) {
      // atlas/path 不再消费整段栅格，立即释放之前的 Canvas/GPU 资源。
      this._releaseRasterTextures()
      this._parent.requestDraw()
      return
    }
    this._parent.requestDraw()
  }

  /** fragment 颜色的语义色 token（`@token`）→ 当前主题实际色；非 token 原样返回。 */
  protected _resolveThemeColor<T = any>(value: T): T | string {
    return this._parent.tree?.resolveThemeColor(value) ?? value
  }

  /**
   * 派生结构上已就地解析过的 token 原值：key = 派生对象，value = { 属性名: '@token' }。
   *
   * 就地写入实际色会丢掉 token 本身，而布局可复用时（内容没变）这些派生对象**不会重建**，
   * 于是主题切换后再跑本方法只看到实际色、认不出是 token，颜色就永远停在首次解析的那套主题
   * （暗色下栅格过的文字，切回亮色仍是白字）。故记下原值，每次栅格都按当前主题重新解析。
   */
  protected _themeColorOrigins = new WeakMap<object, Record<string, string>>()

  // 纹理栅格路径由 modern-text 直接消费 base 的派生样式（computedStyle / computedFill / computedOutline），
  // 不像 atlas/path 路径在绘制时才惰性 _resolveThemeColor —— 语义色 token（@surface / @on-surface 等）
  // 会原样落到 modern-text 的 Canvas2D fillStyle，被浏览器判为非法色而忽略，fillStyle 沿用上一次的值
  // （常见是刚填过的白底/黑底），使元素整块被填成纯色、文字“消失”。故栅格前先把 base 派生结构里
  // 的颜色 token 解析为当前主题实际色，与 atlas/path 路径口径一致。
  protected _resolveBaseThemeColors(): void {
    if (!this._parent.tree) {
      return
    }
    const resolveOn = (style: any, keys: readonly string[]): void => {
      if (!style) {
        return
      }
      for (const key of keys) {
        const origins = this._themeColorOrigins.get(style)
        // 解析过的以记下的原 token 为准（此刻 style[key] 已是实际色，认不出是 token）
        const source = origins?.[key] ?? style[key]
        if (typeof source !== 'string' || source.charCodeAt(0) !== 64 /* '@' */) {
          continue
        }
        if (!origins?.[key]) {
          const next = origins ?? {}
          next[key] = source
          this._themeColorOrigins.set(style, next)
        }
        style[key] = this._resolveThemeColor(source)
      }
    }
    // fill / outline 的 color 必须与 style.color 一同解析：Canvas2D 取 pathStyle.fill 时
    // **computedFill.color 优先于 style.color**（见 modern-text Canvas2DRenderer），漏掉它
    // 等于整段文字都用未解析的 token 去填色。computedFill / computedOutline 是 modern-text 每次
    // update 重建的拷贝（clearUndef / 浅拷贝），就地改不会污染文档里的 text.fill。
    const resolveFillLike = (v: any): void => resolveOn(v, ['color'])

    resolveOn(this.base.computedStyle, ['backgroundColor', 'color'])
    resolveFillLike(this.base.computedFill)
    resolveFillLike(this.base.computedOutline)
    for (const paragraph of this.base.paragraphs) {
      resolveOn((paragraph as any).style, ['backgroundColor'])
      resolveOn(paragraph.computedStyle, ['backgroundColor', 'color'])
      resolveFillLike(paragraph.computedFill)
      resolveFillLike(paragraph.computedOutline)
      for (const fragment of paragraph.fragments) {
        resolveOn((fragment as any).style, ['backgroundColor'])
        resolveOn(fragment.computedStyle, ['backgroundColor', 'color'])
        resolveFillLike(fragment.computedFill)
        resolveFillLike(fragment.computedOutline)
      }
    }
    // 列表标记（圆点 / 有序编号）在 modern-text update 阶段按段落文字色生成 path，彼时 color
    // 仍是 `@token`；须在栅格前随主题解析，否则暗色/亮色下标记被画成无效色（回退黑）。
    const listStyle = this.base.plugins.get('listStyle') as { pathSet?: { paths: { style: any }[] } } | undefined
    listStyle?.pathSet?.paths.forEach(path => resolveOn(path.style, ['fill', 'stroke']))
  }

  // 整段栅格化到 CanvasTexture（atlas 不适用时的回退路径：effects/outline/渐变/图片填充/超大字形）。
  protected _rasterTexture(): void {
    this._resolveBaseThemeColors()
    const width = Math.ceil(this.base.boundingBox.width)
    const height = Math.ceil(this.base.boundingBox.height)
    const pixelRatio = this._getRasterPixelRatio(width, height)
    const maxTile = Math.floor((getMaxTextureSize() - TEXTURE_SIZE_MARGIN) / pixelRatio)
    if (width <= maxTile && height <= maxTile) {
      this._releaseTiles()
      const texture = this._texture
      texture.pixelRatio = pixelRatio
      texture.width = width
      texture.height = height
      this.base.render({ view: texture.source, pixelRatio })
      texture.requestUpdate('source')
    }
    else {
      this._renderTiles(width, height, pixelRatio, maxTile)
    }
    this._textureStale = false
  }

  /** 栅格总像素始终不超过预算；普通尺寸仍保持原来的 2 倍超采样。 */
  protected _getRasterPixelRatio(width: number, height: number): number {
    const area = width * height
    if (!Number.isFinite(area) || area <= 0) {
      return DEFAULT_TEXT_PIXEL_RATIO
    }
    const budgetRatio = Math.sqrt(MAX_TEXT_RASTER_PIXELS / area)
    // 极端长宽下至少让长边有 1 个设备像素，避免 0 尺寸和除零。
    const minimumRatio = 1 / Math.max(width, height)
    let pixelRatio = Math.max(minimumRatio, Math.min(DEFAULT_TEXT_PIXEL_RATIO, budgetRatio))

    // Canvas backing store 会对两条边分别 ceil；直接使用面积开方值会因两个取整多出少量像素。
    // 只有触及预算时才二分收紧，确保真实 source.width * source.height 也严格不越界。
    const backingPixels = (ratio: number): number => Math.ceil(width * ratio) * Math.ceil(height * ratio)
    if (backingPixels(pixelRatio) > MAX_TEXT_RASTER_PIXELS) {
      let low = minimumRatio
      let high = pixelRatio
      for (let i = 0; i < 32; i++) {
        const mid = (low + high) / 2
        if (backingPixels(mid) <= MAX_TEXT_RASTER_PIXELS) {
          low = mid
        }
        else {
          high = mid
        }
      }
      pixelRatio = low
    }
    return pixelRatio
  }

  protected _exceedsRasterPixelBudget(width = this.base.boundingBox.width, height = this.base.boundingBox.height): boolean {
    return width * height * DEFAULT_TEXT_PIXEL_RATIO ** 2 > MAX_TEXT_RASTER_PIXELS
  }

  // 把文字按 maxTile 切成 cols×rows 块逐块栅格；复用已有 tile 纹理（多退少补），
  // 每块只渲染 boundingBox 内对应子区域（modern-text 的 region 参数）。
  protected _renderTiles(width: number, height: number, pixelRatio: number, maxTile: number): void {
    const cols = Math.ceil(width / maxTile)
    const rows = Math.ceil(height / maxTile)
    const need = cols * rows
    while (this._tiles.length > need) {
      this._tiles.pop()!.texture.destroy()
    }
    let i = 0
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = c * maxTile
        const y = r * maxTile
        const w = Math.min(maxTile, width - x)
        const h = Math.min(maxTile, height - y)
        let tile = this._tiles[i]
        if (!tile) {
          tile = { texture: new CanvasTexture({ mipmap: true }), x, y, w, h }
          this._tiles[i] = tile
        }
        tile.x = x
        tile.y = y
        tile.w = w
        tile.h = h
        const tex = tile.texture
        tex.pixelRatio = pixelRatio
        tex.width = w
        tex.height = h
        this.base.render({ view: tex.source, pixelRatio, region: { x, y, width: w, height: h } })
        tex.requestUpdate('source')
        i++
      }
    }
  }

  protected _releaseTiles(): void {
    if (this._tiles.length) {
      this._tiles.forEach(t => t.texture.destroy())
      this._tiles = []
    }
  }

  protected _releaseRasterTextures(): void {
    this._releaseTiles()
    const texture = this._texture
    if (!texture.destroyed && (texture.width !== 1 || texture.height !== 1 || texture.pixelRatio !== 1)) {
      // 先缩逻辑尺寸再恢复 pixelRatio，避免超长纹理在中间态短暂变成 1 倍全尺寸并被 WebGL 上传。
      texture.width = 1
      texture.height = 1
      texture.pixelRatio = 1
      texture.requestUpdate('source')
    }
  }

  protected _releaseTextureMap(): void {
    this._textureMapVersion++
    this._ownedTextureMap.forEach(texture => texture.destroy())
    this._ownedTextureMap.clear()
    this._textureMap.clear()
  }

  protected _updateTextureMap(): void {
    this._releaseTextureMap()
    if (this.useTextureDraw()) {
      return
    }
    const version = this._textureMapVersion
    const pGlyphBoxs: BoundingBox[] = []
    this.base.paragraphs.forEach((p, pIndex) => {
      const fGlyphBoxs: BoundingBox[] = []
      p.fragments.forEach((f, fIndex) => {
        if (f.characters.length) {
          const fGlyphBox = BoundingBox.from(
            ...f.characters.map(c => c.compatibleGlyphBox),
          )
          this._updateTexture(`${pIndex}.${fIndex}.fill`, f.fill, fGlyphBox, version)
          this._updateTexture(`${pIndex}.${fIndex}.outline`, f.outline, fGlyphBox, version)
          fGlyphBoxs.push(fGlyphBox)
        }
      })
      if (fGlyphBoxs.length) {
        const pGlyphBox = BoundingBox.from(...fGlyphBoxs)
        this._updateTexture(`${pIndex}.fill`, p.fill, pGlyphBox, version)
        this._updateTexture(`${pIndex}.outline`, p.outline, pGlyphBox, version)
        pGlyphBoxs.push(pGlyphBox)
      }
    })
    if (pGlyphBoxs.length) {
      const glyphBox = BoundingBox.from(...pGlyphBoxs)
      this._updateTexture('fill', this.fill, glyphBox, version)
      this._updateTexture('outline', this.outline, glyphBox, version)
    }
  }

  protected async _updateTexture(key: string, fill: NormalizedFill | undefined, box: BoundingBox, version: number): Promise<void> {
    if (fill && Object.keys(fill).length > 0) {
      const texture = await this._loadTexture(normalizeFill(fill), box)
      if (version !== this._textureMapVersion || this.destroyed) {
        if (texture instanceof GradientTexture) {
          texture.destroy()
        }
        return
      }
      this._textureMap.set(key, {
        texture,
        box,
      })
      if (texture instanceof GradientTexture) {
        this._ownedTextureMap.set(key, texture)
      }
      this._parent.requestDraw()
    }
  }

  protected async _loadTexture(fill: NormalizedFill, box: any): Promise<Texture2D | undefined> {
    if (fill.linearGradient || fill.radialGradient) {
      return new GradientTexture(
        (fill.linearGradient ?? fill.radialGradient)!,
        box.width,
        box.height,
      )
    }
    else if (!isNone(fill.image)) {
      this._parent.tree?.log(`load image ${fill.image}`)
      return await assets.texture.load(fill.image)
    }
    else {
      return undefined
    }
  }

  setContent(content: TextContent): void {
    this.content = normalizeTextContent(content)
  }

  getStringContent(): string {
    return this.base.toString()
  }

  measure(): MeasureResult {
    this.update()
    return this.base.measure()
  }

  isValid(): boolean {
    return Boolean(
      this.enabled
      && !/^\s*$/.test(this.getStringContent()),
    )
  }

  protected _createTransformVertex(): TransformVertex | undefined {
    return undefined
    // const parent = this._parent
    // if (parent.scale.x > 0 && parent.scale.y > 0) {
    //   return undefined
    // }
    // const scale = parent.scale.x * parent.scale.y
    // const pivot = parent.pivot
    // const t2d = new Transform2D()
    //   .translate(-pivot.x, -pivot.y)
    //   .scale(scale > 0 ? 1 : -1, 1)
    //   .translate(pivot.x, pivot.y)
    // const { a, c, tx, b, d, ty } = t2d.toObject()
    // let x, y
    // return (vertices, i) => {
    //   x = vertices[i]
    //   y = vertices[i + 1]
    //   vertices[i] = (a * x) + (c * y) + tx
    //   vertices[i + 1] = (b * x) + (d * y) + ty
    // }
  }

  useTextureDraw(): boolean {
    let drawMode = this.drawMode
    if (drawMode === 'auto') {
      const requiresTexture = Boolean(this.effects?.length)
        || this.content.some((p) => {
          return p.fragments.some(f => Boolean(
            f.highlightImage
            || f.highlight?.image,
          ))
        })
      if (requiresTexture) {
        drawMode = 'texture'
      }
      else if (this._exceedsRasterPixelBudget()) {
        // 渐变/图片填充、描边、变形和装饰都可由 path 路径精确表达。超大文字改走矢量，
        // 避免为了保留清晰度而创建覆盖整篇内容的巨型纹理。
        drawMode = 'path'
      }
      else {
        drawMode = this._autoDrawMode ?? 'texture'
      }
    }
    return drawMode === 'texture'
  }

  protected _pathDraw(ctx: CanvasContext): void {
    const transformVertex = this._createTransformVertex()
    this.base.pathSets.forEach((pathSet) => {
      pathSet.paths.forEach((path) => {
        const meta = path.getMeta()

        if (meta instanceof Character) {
          const fIndex = meta.parent.index
          const pIndex = meta.parent.parent.index

          if (path.style.fill && !isNone(path.style.fill)) {
            if (typeof path.style.fill === 'object') {
              const fill = path.style.fill as NormalizedFill
              const texture
                = this._textureMap.get(`${pIndex}.${fIndex}.fill`)
                  ?? this._textureMap.get(`${pIndex}.fill`)
                  ?? this._textureMap.get('fill')

              if (
                fill.enabled !== false
                && (texture || fill.color)
              ) {
                ctx.addPath(path)
                ctx.style = { ...path.style }
                ctx.fillStyle = texture?.texture ?? this._resolveThemeColor(fill.color)
                ctx.fill({
                  ...getFillDrawOptions(
                    fill,
                    texture?.box ?? {
                      x: 0,
                      y: 0,
                      width: this._parent.size.width,
                      height: this._parent.size.height,
                    },
                  ),
                  transformVertex,
                })
              }
            }
            else {
              ctx.addPath(path)
              ctx.style = { ...path.style }
              ctx.fill({
                transformVertex,
              })
            }
          }

          if (path.style.stroke && !isNone(path.style.stroke)) {
            if (typeof path.style.stroke === 'object') {
              const outline = path.style.stroke as NormalizedOutline
              const texture
                = this._textureMap.get(`${pIndex}.${fIndex}.outline`)
                  ?? this._textureMap.get(`${pIndex}.outline`)
                  ?? this._textureMap.get('outline')
              if (
                outline.enabled !== false
                && (texture || outline.color)
                && (outline.width === undefined || outline.width)
              ) {
                ctx.addPath(path)
                ctx.style = { ...path.style }
                ctx.lineWidth = outline.width || 1
                ctx.strokeStyle = texture?.texture ?? this._resolveThemeColor(outline.color)
                ctx.lineCap = outline.lineCap
                ctx.lineJoin = outline.lineJoin
                ctx.stroke({
                  ...getFillDrawOptions(
                    outline,
                    texture?.box ?? {
                      x: 0,
                      y: 0,
                      width: this._parent.size.width,
                      height: this._parent.size.height,
                    },
                  ),
                  transformVertex,
                })
              }
            }
            else {
              ctx.addPath(path)
              ctx.style = { ...path.style }
              ctx.stroke({
                transformVertex,
              })
            }
          }
        }
        else {
          ctx.addPath(path)
          ctx.style = { ...path.style }

          if (path.style.fill && !isNone(path.style.fill)) {
            ctx.fill({
              transformVertex: this._createTransformVertex(),
            })
          }

          if (path.style.stroke && !isNone(path.style.stroke)) {
            ctx.stroke({
              transformVertex: this._createTransformVertex(),
            })
          }
        }
      })
    })
  }

  protected _textureDraw(ctx: CanvasContext): void {
    const { left = 0, top = 0, width, height } = this.base.boundingBox
    if (this._tiles.length) {
      // 分块：逐块贴到各自子矩形（块在 boundingBox 内偏移 (x,y)、尺寸 (w,h)）。
      for (const tile of this._tiles) {
        this._drawTextureRect(ctx, tile.texture, left + tile.x, top + tile.y, tile.w, tile.h)
      }
    }
    else {
      this._drawTextureRect(ctx, this._texture, left, top, width, height)
    }
  }

  // 把一张纹理铺满给定矩形（rx,ry,rw,rh），UV [0,1] 映射到该矩形。
  protected _drawTextureRect(ctx: CanvasContext, texture: Texture2D, rx: number, ry: number, rw: number, rh: number): void {
    ctx.fillStyle = texture
    ctx.rect(rx, ry, rw, rh)
    const { a, c, tx, b, d, ty } = new Transform2D()
      .translate(-rx, -ry)
      .scale(1 / rw, 1 / rh)
    let x, y
    ctx.fill({
      transformUv: (uvs, i) => {
        x = uvs[i]
        y = uvs[i + 1]
        uvs[i] = (a * x) + (c * y) + tx
        uvs[i + 1] = (b * x) + (d * y) + ty
      },
      transformVertex: this._createTransformVertex(),
    })
  }

  /**
   * 取得 atlas 能直接绘制的字形颜色。
   *
   * modern-text 的实际填色优先级是 computedFill.color > computedStyle.color。纯色 fill 与
   * style.color 一样都能由 glyph atlas 表达，不能仅因为上层配置了 text/paragraph/fragment.fill
   * 就把整段文字踢回大纹理；否则超长文本会创建数张接近 GPU 上限的 CanvasTexture。
   * 渐变、图片、预设以及未来新增的 fill 字段仍保守回退栅格路径，避免丢失视觉语义。
   */
  protected _getAtlasCharacterColor(character: Character): string | undefined {
    const fill = character.computedFill
    if (fill?.enabled) {
      for (const [key, value] of Object.entries(fill)) {
        if (key !== 'enabled' && key !== 'color' && !isNone(value)) {
          return undefined
        }
      }
      if (!isNone(fill.color)) {
        return typeof fill.color === 'string' ? fill.color : undefined
      }
    }
    return typeof character.computedStyle.color === 'string'
      ? character.computedStyle.color
      : undefined
  }

  // atlas 适用条件：drawMode 非强制 path/texture、无 effects/outline/高亮图片、无复杂填充
  // （纯色 fill 可直接作为字形颜色），且最大字号不超过单页容量（超大字走 tiling 回退）。
  protected _computeAtlasEligible(): boolean {
    if (this.drawMode === 'texture' || this.drawMode === 'path') {
      return false
    }
    if (Boolean(this.effects?.length) || Boolean(this.outline?.width)) {
      return false
    }
    // 文字变形（arch/wave/flag…）逐字平移+旋转字形几何，atlas 的轴对齐 quad 表达不了旋转，
    // 必须走整段栅格化（base.render 会跑 deformation 插件）。
    if (this.deformation && !isNone(this.deformation) && (this.deformation as any).type) {
      return false
    }
    const hasComplexFragment = this.content.some(p => p.fragments.some(f => Boolean(
      f.highlightImage || f.highlight?.image,
    )))
    if (hasComplexFragment) {
      return false
    }
    // 背景、下划线/删除线/上划线、列表标记、高亮等由各插件绘制到独立 pathSet；atlas 只逐字形
    // 画字形 quad、不含这些额外绘制，任一非空就必须回退纹理路径，否则装饰会整片丢失。
    for (const name of ['background', 'textDecoration', 'listStyle', 'highlight']) {
      if ((this.base.plugins.get(name) as any)?.pathSet?.paths?.length) {
        return false
      }
    }
    // 单页设备尺寸上限 PAGE(2048) / superSample(2)，留 1.5 余量给高瘦字形。
    const maxGlyphLogical = (2048 / sharedGlyphAtlas.superSample) / 1.5
    const chars = this.base.characters
    for (let i = 0; i < chars.length; i++) {
      const cs = chars[i].computedStyle
      if (!this._getAtlasCharacterColor(chars[i])) {
        return false
      }
      if (cs.fontSize > maxGlyphLogical) {
        return false
      }
    }
    return true
  }

  // 逐字形 quad 批渲染：每唯一字形向共享 atlas 取 slot（miss 时栅格化一次），按页纹理分组
  // 累积顶点/UV/索引，每页一次 drawMesh → 同纹理 quad 经批渲染塌缩成 ~1 draw call。
  // 返回 false 表示遇到无法装箱的字形，调用方回退整段栅格。
  protected _atlasDraw(ctx: CanvasContext): boolean {
    const atlas = sharedGlyphAtlas
    const chars = this.base.characters
    const groups = new Map<CanvasTexture, { v: number[], uv: number[], idx: number[], n: number }>()
    for (let i = 0; i < chars.length; i++) {
      const ch = chars[i]
      const gb = ch.glyphBox
      if (!gb || gb.width <= 0 || gb.height <= 0) {
        continue
      }
      const cs = ch.computedStyle
      const sourceColor = this._getAtlasCharacterColor(ch)
      if (!sourceColor) {
        return false
      }
      // 语义色 token 在此惰性解析为当前主题实际色（key 含 color，主题变了自然换 atlas slot）。
      const color = this._resolveThemeColor(sourceColor) as string
      const italic = cs.fontStyle === 'italic' ? 1 : 0
      // 声明的字体名在异步加载前后不变，实际字形却从 fallback 切换成目标字体。
      // 使用测量该字形时的字体身份，避免复用加载前、缺字回退或其它字体库的旧纹理。
      const key = `${ch.glyphFontId}|${ch.content}|${cs.fontFamily}|${cs.fontSize}|${cs.fontWeight ?? 400}|${italic}|${color}`
      const left = gb.left
      const top = gb.top
      const slot = atlas.acquire(key, gb.width, gb.height, (c2d) => {
        // ctx 已被 atlas 预置（设备像素、缩放=superSample、原点=slot 内部左上）。
        // 把字形 path 平移到 ink 盒原点后绘制（path 惰性构建，仅 miss 时触发）。
        c2d.translate(-left, -top)
        ch.path.drawTo(c2d, { fill: color, fillRule: 'nonzero', stroke: 'none' })
      })
      if (!slot) {
        return false
      }
      let g = groups.get(slot.texture)
      if (!g) {
        g = { v: [], uv: [], idx: [], n: 0 }
        groups.set(slot.texture, g)
      }
      const b = g.n * 4
      const right = left + gb.width
      const bottom = top + gb.height
      g.v.push(left, top, right, top, right, bottom, left, bottom)
      g.uv.push(slot.u0, slot.v0, slot.u1, slot.v0, slot.u1, slot.v1, slot.u0, slot.v1)
      g.idx.push(b, b + 1, b + 2, b, b + 2, b + 3)
      g.n++
    }
    for (const [texture, g] of groups) {
      if (!g.n) {
        continue
      }
      ctx.fillStyle = texture
      ctx.drawMesh(g.v, g.uv, g.idx)
    }
    return true
  }

  draw(): void {
    const ctx = this._parent.context

    if (this._atlasEligible && this._atlasDraw(ctx)) {
      return
    }

    if (this.useTextureDraw()) {
      if (this._textureStale) {
        this._rasterTexture()
      }
      this._textureDraw(ctx)
    }
    else {
      this._pathDraw(ctx)
    }
  }

  process(_delta: number): void {
    //
  }

  protected override _destroy(): void {
    super._destroy()
    this._releaseTextureMap()
    this._releaseTiles()
    this._texture.destroy()
  }
}
