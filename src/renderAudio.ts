/** 序列化画布中可参与声音导出的字段；时间单位与画布一致，均为毫秒。 */
export interface AudioSceneNode {
  is?: string
  src?: string
  delay?: number
  duration?: number
  loop?: boolean
  muted?: boolean
  volume?: number
  paused?: boolean
  style?: { visibility?: string, opacity?: number, [key: string]: unknown }
  meta?: { inCanvasIs?: string }
  children?: AudioSceneNode[]
}

export interface VideoAudioClip {
  src: string
  start: number
  end: number
  /** 视频本地时钟的零点，可能早于导出起点。 */
  origin: number
  loop: boolean
  /** 节点时间轴的循环周期；0 表示不单独重置节点时钟。 */
  period: number
  volume: number
}

/** 从导出树收集音轨，不创建播放器，也不改变正在编辑的画布。 */
export function collectVideoAudioClips(data: AudioSceneNode, startTime: number, endTime: number): VideoAudioClip[] {
  const clips: VideoAudioClip[] = []
  function visit(node: AudioSceneNode, parentStart: number, parentDuration: number, from: number, to: number): void {
    if (node.paused || node.style?.visibility === 'hidden' || node.style?.opacity === 0)
      return
    const origin = parentStart + (node.delay ?? 0)
    const duration = parentDuration
      ? Math.min(origin + (node.duration ?? 0), parentStart + parentDuration) - origin
      : (node.duration ?? 0)
    const video = (node.is || node.meta?.inCanvasIs) === 'Video2D'
    const loop = node.loop ?? video
    const start = Math.max(from, origin)
    const end = duration > 0 && !loop ? Math.min(to, origin + duration) : to
    if (end <= start)
      return
    if (video && node.src && !node.muted && (node.volume ?? 1) > 0) {
      clips.push({ src: node.src, start, end, origin, loop, period: loop && duration > 0 ? duration : 0, volume: Math.min(1, node.volume ?? 1) })
    }
    for (const child of node.children ?? [])
      visit(child, origin, duration, start, end)
  }
  visit(data, 0, 0, startTime, endTime)
  return clips
}

export interface RenderAudioOptions {
  data: AudioSceneNode
  startTime: number
  endTime: number
  sampleRate?: number
  signal?: AbortSignal
  /** 输出与已解码 PCM 的预算，默认 256 MiB。 */
  maxBytes?: number
  onProgress?: (progress: number) => void
  /** 容器解码由格式插件提供；无音轨返回 undefined，加载/解码失败应抛错。 */
  loadAudio: (src: string, context: OfflineAudioContext, options: { signal?: AbortSignal, maxBytes: number }) => Promise<{ buffer: AudioBuffer, duration: number } | undefined>
}

/** 按视频本地时钟离线混音；多个节点共享解码数据，但各自保留独立的时间和音量。 */
export async function renderAudio({ data, startTime, endTime, loadAudio, sampleRate = 48000, signal, maxBytes = 256 * 1024 * 1024, onProgress }: RenderAudioOptions): Promise<AudioBuffer | undefined> {
  signal?.throwIfAborted()
  if (!Number.isFinite(sampleRate) || sampleRate < 8000 || sampleRate > 96000 || !Number.isFinite(maxBytes) || maxBytes <= 0)
    throw new Error('Invalid audio rendering budget')
  if (!Number.isFinite(startTime) || !Number.isFinite(endTime) || endTime <= startTime)
    throw new Error('Invalid audio export time range')
  const clips = collectVideoAudioClips(data, startTime, endTime)
  if (!clips.length)
    return
  const length = Math.ceil((endTime - startTime) * sampleRate / 1000)
  let usedBytes = length * 2 * Float32Array.BYTES_PER_ELEMENT
  if (usedBytes > maxBytes)
    throw new Error('音频时长超出导出内存上限，请缩短视频后重试')
  if (typeof globalThis.OfflineAudioContext === 'undefined')
    throw new Error('当前浏览器不支持音频处理，无法导出有声 MP4，请更新浏览器或换用 Chrome / Edge')
  const context = new OfflineAudioContext(2, length, sampleRate)
  const sources = new Map<string, Awaited<ReturnType<RenderAudioOptions['loadAudio']>>>()
  let scheduled = false
  for (const [index, clip] of clips.entries()) {
    signal?.throwIfAborted()
    if (!sources.has(clip.src)) {
      const decoded = await loadAudio(clip.src, context, { signal, maxBytes: maxBytes - usedBytes })
      signal?.throwIfAborted()
      if (decoded) {
        usedBytes += decoded.buffer.length * decoded.buffer.numberOfChannels * Float32Array.BYTES_PER_ELEMENT
        if (usedBytes > maxBytes)
          throw new Error('视频原声音轨超出导出内存上限，请减少视频或缩短时长')
      }
      sources.set(clip.src, decoded)
    }
    onProgress?.((index + 1) / clips.length * 0.8)
    const source = sources.get(clip.src)
    if (!source)
      continue
    const { buffer, duration } = source
    if (!Number.isFinite(duration) || duration <= 0)
      throw new Error('Invalid video audio duration')
    const gain = context.createGain()
    gain.gain.value = clip.volume
    gain.connect(context.destination)
    // 每段在视频结束或节点时间轴重置处切开，避免音轨短于画面时提前循环。
    for (let at = clip.start; at < clip.end;) {
      const local = clip.period ? (at - clip.origin) % clip.period : at - clip.origin
      if (!clip.loop && local >= duration)
        break
      const offset = clip.loop ? local % duration : local
      const length = Math.min(clip.end - at, duration - offset, clip.period ? clip.period - local : Infinity)
      const audible = Math.min(length, buffer.duration * 1000 - offset)
      if (audible > 0) {
        const node = context.createBufferSource()
        node.buffer = buffer
        node.connect(gain)
        node.start((at - startTime) / 1000, offset / 1000, audible / 1000)
        scheduled = true
      }
      at += Math.max(length, 1000 / sampleRate)
    }
  }
  if (!scheduled)
    return
  signal?.throwIfAborted()
  const mixed = await context.startRendering()
  signal?.throwIfAborted()
  // 多段声音叠加时统一衰减，保留相对音量并避免编码后削波。
  let peak = 1
  for (let c = 0; c < mixed.numberOfChannels; c++) {
    for (const sample of mixed.getChannelData(c))
      peak = Math.max(peak, Math.abs(sample))
  }
  if (peak > 1) {
    for (let c = 0; c < mixed.numberOfChannels; c++) {
      const channel = mixed.getChannelData(c)
      for (let i = 0; i < channel.length; i++)
        channel[i] /= peak
    }
  }
  onProgress?.(1)
  return mixed
}
