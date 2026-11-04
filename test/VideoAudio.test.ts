import { describe, expect, it, vi } from 'vitest'
import { Video2D } from '../src'

describe('视频原声预览', () => {
  function fixture(properties = {}) {
    const video = new Video2D(properties)
    const texture = { duration: 2, currentTime: 0, muted: true, volume: 1, paused: true, isReady: true, seeking: false, isPlaying: false, play: vi.fn(), pause: vi.fn(), waitSeek: vi.fn(async () => {}) }
    Object.assign(video, { texture })
    Object.defineProperty(video, '_timeline', { value: { playing: true, playbackRate: 1 } })
    vi.spyOn(video, 'isVisibleInTree').mockReturnValue(true)
    return { video, texture, update: () => (video as any)._updateVideoCurrentTime() }
  }

  it('音量和静音参与序列化，播放时应用到媒体元素', () => {
    const { video, texture, update } = fixture({ muted: true, volume: 0.35 })
    update()
    expect(texture.muted).toBe(true)
    expect(texture.volume).toBe(0.35)
    expect(video.toJSON()).toMatchObject({ muted: true, volume: 0.35 })
    const restored = new Video2D(JSON.parse(JSON.stringify(video.toJSON())))
    expect(restored.muted).toBe(true)
    expect(restored.volume).toBe(0.35)
    video.muted = false
    update()
    expect(texture.muted).toBe(false)
  })

  it('移出视口仍保留原声，隐藏节点时暂停', () => {
    const { video, texture, update } = fixture()
    ;(video as any)._renderCulled = true
    update()
    expect(texture.play).toHaveBeenCalledOnce()
    texture.paused = false
    vi.mocked(video.isVisibleInTree).mockReturnValue(false)
    update()
    expect(texture.pause).toHaveBeenCalledOnce()
  })

  it('非循环视频到结束处停止，而不是回到第一帧', () => {
    const { video, texture, update } = fixture({ loop: false })
    ;(video as any)._currentTime = 2500
    update()
    expect(texture.play).not.toHaveBeenCalled()
    expect(texture.currentTime).toBe(2)
  })

  it('独立视频播放和暂停不跟随全局播放态，也不影响其他视频', () => {
    const a = fixture({ loop: false })
    const b = fixture({ loop: false })
    ;(a.video as any)._timeline.playing = false
    a.video.setLocalTime(500).setStandalonePlaying(true)
    expect(a.texture.play).toHaveBeenCalledOnce()
    expect(a.texture.currentTime).toBe(0.5)
    expect(b.texture.play).not.toHaveBeenCalled()
    a.texture.paused = false
    a.video.setStandalonePlaying(false)
    expect(a.texture.pause).toHaveBeenCalledOnce()
    ;(a.video as any)._timeline.playing = true
    a.update()
    expect(a.texture.play).toHaveBeenCalledOnce()
    b.update()
    expect(b.texture.play).toHaveBeenCalledOnce()
    // 独立播放只是预览状态，克隆/导出仍默认跟随时间轴。
    expect(new Video2D(a.video.toJSON()).standalone).toBe(false)
  })
})
