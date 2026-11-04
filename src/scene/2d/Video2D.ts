import type { Node } from '../main'
import type { VideoTexture } from '../resources'
import type { TextureRect2DProperties } from './TextureRect2D'
import { property } from 'modern-idoc'
import { assets } from '../../asset'
import { clamp, customNode } from '../../core'
import { TextureRect2D } from './TextureRect2D'

export interface Video2DProperties extends TextureRect2DProperties {
  src: string
  loop: boolean
  muted: boolean
  volume: number
}

@customNode('Video2D')
export class Video2D extends TextureRect2D<VideoTexture> {
  @property({ fallback: '' }) declare src: string

  /**
   * Loop playback, on by default.
   *
   * `_updateVideoCurrentTime` has always forwarded this to the underlying `<video>`, but the
   * property itself was never declared — it read as `undefined`, so native looping stayed off and
   * a finished video only restarted via the fallbacks below (re-`play()` once `paused` flips, plus
   * drift correction). Those are fragile: when the drift stays under the threshold, or the element
   * is momentarily culled/invisible (which pauses and returns early), playback sticks on the last
   * frame while the timeline keeps looping. Declaring it — defaulting to on — lets the browser
   * loop natively and keeps the fallbacks as a safety net rather than the mechanism.
   */
  @property({ fallback: true }) declare loop: boolean

  @property({ fallback: false }) declare muted: boolean
  @property({ fallback: 1 }) declare volume: number

  get videoDuration(): number { return (this.texture?.duration ?? 0) * 1000 }

  protected _wait = Promise.resolve()
  protected _loadAbort?: AbortController
  protected _standalonePlaying = false

  /** 本地时钟预览的播放态，不写入文档；关闭后仍保持独立时钟以冻结当前帧。 */
  setStandalonePlaying(playing: boolean): this {
    this.setStandalone(true)
    this._standalonePlaying = playing
    this._updateVideoCurrentTime()
    this.requestDraw()
    return this
  }

  constructor(properties?: Partial<Video2DProperties>, children: Node[] = []) {
    super()
    this.setProperties(properties)
    this.append(children)
  }

  protected override _updateProperty(key: string, value: any, oldValue: any): void {
    super._updateProperty(key, value, oldValue)

    switch (key) {
      case 'src':
        this._wait = this._load(value)
        break
    }
  }

  waitLoad(): Promise<void> { return this._wait }

  protected async _load(src: string): Promise<void> {
    this._loadAbort?.abort()
    const ac = new AbortController()
    this._loadAbort = ac
    const { signal } = ac

    const texture = await assets.video.load(src)
    if (signal.aborted) {
      texture.destroy()
      return
    }
    this.texture?.destroy()
    this.texture = texture
    this._updateVideoCurrentTime()
    this.requestDraw()
  }

  protected override _destroy(): void {
    this._loadAbort?.abort()
    this.texture?.destroy()
    this.texture = undefined
    super._destroy()
  }

  protected _updateVideoCurrentTime(): void {
    const texture = this.texture
    if (!texture)
      return
    const durationMs = this.videoDuration
    if (!Number.isFinite(durationMs) || durationMs <= 0)
      return

    // 隐藏、暂停时停止媒体；有原声的视频移出视口仍继续播放，避免平移画布打断声音。
    // 静音的离屏视频继续沿用裁剪优化。
    if (!this.isVisibleInTree() || (!this.standalone && this.paused) || (this._renderCulled && (this.muted || this.volume <= 0))) {
      if (!texture.paused) {
        texture.pause()
      }
      return
    }

    const targetSec = Math.max(0, this.loop ? this.currentTime % durationMs : Math.min(this.currentTime, durationMs)) / 1000

    // 连续正向播放 → 原生播放 + 漂移校正；暂停 / scrub / 反向 → 逐帧精确 seek。
    // 播放态与带符号倍速由宿主显式写入时间轴（见 Timeline.playing / playbackRate）。
    const timeline = this._timeline
    const rate = this.standalone ? 1 : (timeline?.playbackRate ?? 1)
    const playingForward = (this.standalone ? this._standalonePlaying : Boolean(timeline?.playing)) && rate > 0

    if (playingForward && (this.loop || this.currentTime < durationMs)) {
      texture.muted = this.muted
      texture.volume = clamp(Number.isFinite(this.volume) ? this.volume : 1, 0, 1)
      texture.loop = this.loop
      texture.playbackRate = clamp(rate, 0.0625, 16)
      if (texture.paused && texture.isReady) {
        texture.play()
      }
      // 仅当漂移超阈值才 seek 校正（阈值随倍速放宽），避免逐帧 seek 的高开销。
      const drift = Math.abs(texture.currentTime - targetSec)
      if (!texture.seeking && drift > Math.max(0.3, clamp(rate, 1, 16) * 0.2)) {
        texture.currentTime = targetSec
      }
    }
    else {
      if (!texture.paused) {
        texture.pause()
      }
      if (!texture.isPlaying && !texture.seeking && texture.currentTime !== targetSec) {
        texture.currentTime = targetSec
        assets.awaitBy(() => texture.waitSeek(this._loadAbort?.signal))
      }
    }
  }

  protected override _process(delta: number): void {
    super._process(delta)
    this._updateVideoCurrentTime()
  }
}
