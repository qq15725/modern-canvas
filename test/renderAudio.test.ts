import { afterEach, describe, expect, it, vi } from 'vitest'
import { collectVideoAudioClips, renderAudio } from '../src/renderAudio'

const video = { meta: { inCanvasIs: 'Video2D' }, src: 'video.mp4' }
afterEach(() => vi.unstubAllGlobals())

describe('视频原声时间轴', () => {
  it('保留父子延时、选区起点以及非循环父节点的结束时间', () => {
    const clips = collectVideoAudioClips({ delay: 1000, duration: 4000, children: [{ ...video, delay: 500 }] }, 2000, 8000)
    expect(clips).toEqual([{ src: 'video.mp4', start: 2000, end: 5000, origin: 1500, loop: true, period: 0, volume: 1 }])
  })

  it('隐藏、透明、静音、零音量和暂停的视频不加入音轨', () => {
    const children = [
      { ...video, muted: true }, { ...video, volume: 0 }, { ...video, paused: true },
      { style: { visibility: 'hidden' }, children: [video] },
      { style: { opacity: 0 }, children: [video] },
      { ...video, volume: 0.25 },
    ]
    expect(collectVideoAudioClips({ children }, 0, 4000)).toEqual([
      { src: 'video.mp4', start: 0, end: 4000, origin: 0, loop: true, period: 0, volume: 0.25 },
    ])
  })

  it('同源视频只解码一次，保留独立时间与音量，短音轨不会提前循环', async () => {
    const scheduled: number[][] = []
    const gains: number[] = []
    const output = { numberOfChannels: 1, getChannelData: () => new Float32Array([0.5]) }
    vi.stubGlobal('OfflineAudioContext', class {
      destination = {}
      createGain() {
        const gain = { value: 0 }
        return { gain, connect: () => gains.push(gain.value) }
      }

      createBufferSource() {
        return { connect: () => {}, start: (...args: number[]) => scheduled.push(args) }
      }

      startRendering() { return Promise.resolve(output) }
    })
    const loadAudio = vi.fn(async () => ({ buffer: { duration: 1, length: 48000, numberOfChannels: 1 } as AudioBuffer, duration: 2000 }))
    await renderAudio({ data: { children: [video, { ...video, delay: 500, loop: false, volume: 0.5 }] }, startTime: 500, endTime: 4500, loadAudio })
    expect(loadAudio).toHaveBeenCalledTimes(1)
    expect(scheduled).toEqual([[0, 0.5, 0.5], [1.5, 0, 1], [3.5, 0, 0.5], [0, 0, 1]])
    expect(gains).toEqual([1, 0.5])
  })

  it('无音轨保持静音，解码失败不能静默丢弃声音', async () => {
    vi.stubGlobal('OfflineAudioContext', class {})
    const options = { data: video, startTime: 0, endTime: 1000 }
    await expect(renderAudio({ ...options, loadAudio: async () => undefined })).resolves.toBeUndefined()
    await expect(renderAudio({ ...options, loadAudio: async () => {
      throw new Error('decode failed')
    } })).rejects.toThrow('decode failed')
  })

  it('缺少音频处理 API 时提示升级，不静默生成无声文件', async () => {
    vi.stubGlobal('OfflineAudioContext', undefined)
    const loadAudio = vi.fn()
    await expect(renderAudio({ data: video, startTime: 0, endTime: 1000, loadAudio })).rejects.toThrow('无法导出有声 MP4')
    expect(loadAudio).not.toHaveBeenCalled()
  })

  it('预算不足时不创建音频上下文、不加载源视频', async () => {
    const context = vi.fn()
    vi.stubGlobal('OfflineAudioContext', context)
    const loadAudio = vi.fn()
    await expect(renderAudio({ data: video, startTime: 0, endTime: 600000, maxBytes: 1024, loadAudio })).rejects.toThrow('内存上限')
    expect(context).not.toHaveBeenCalled()
    expect(loadAudio).not.toHaveBeenCalled()
  })

  it('已取消时不解码，解码过程中取消时不再混音', async () => {
    const controller = new AbortController()
    controller.abort()
    const loadAudio = vi.fn()
    await expect(renderAudio({ data: video, startTime: 0, endTime: 1000, signal: controller.signal, loadAudio })).rejects.toMatchObject({ name: 'AbortError' })
    expect(loadAudio).not.toHaveBeenCalled()
    vi.stubGlobal('OfflineAudioContext', class {})
    const pending = new AbortController()
    await expect(renderAudio({ data: video, startTime: 0, endTime: 1000, signal: pending.signal, loadAudio: async () => {
      pending.abort()
      return undefined
    } })).rejects.toMatchObject({ name: 'AbortError' })
  })

  it('解码后的真实 PCM 超预算时停止，不继续加载下一个视频', async () => {
    vi.stubGlobal('OfflineAudioContext', class {})
    const loadAudio = vi.fn(async () => ({ buffer: { duration: 10, length: 480000, numberOfChannels: 2 } as AudioBuffer, duration: 10000 }))
    await expect(renderAudio({ data: { children: [video, { ...video, src: 'second.mp4' }] }, startTime: 0, endTime: 1000, maxBytes: 500000, loadAudio })).rejects.toThrow('内存上限')
    expect(loadAudio).toHaveBeenCalledTimes(1)
  })

  it('循环视频重置节点时钟，非零导出起点保持源位置', () => {
    expect(collectVideoAudioClips({ ...video, delay: 500, duration: 2000, loop: true }, 1500, 5500)).toEqual([
      { src: 'video.mp4', start: 1500, end: 5500, origin: 500, loop: true, period: 2000, volume: 1 },
    ])
  })
})
