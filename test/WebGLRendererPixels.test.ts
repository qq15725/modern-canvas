import { describe, expect, it, vi } from 'vitest'
import { WebGLRenderer } from '../src/core/renderers/gl/WebGLRenderer'

function renderer(width: number, height: number, source: number[]) {
  const readPixels = vi.fn((_x, _y, _w, _h, _format, _type, output: Uint8Array) => output.set(source))
  const target = {
    gl: { drawingBufferWidth: width, drawingBufferHeight: height, RGBA: 6408, UNSIGNED_BYTE: 5121, readPixels },
  } as unknown as WebGLRenderer
  return { target, readPixels }
}

describe('webGLRenderer.toPixels', () => {
  it('returns straight RGBA for PNG/ImageData while flipping the framebuffer rows', () => {
    const { target } = renderer(2, 2, [
      // WebGL 底行先返回：半透明红色、全透明。
      128, 0, 0, 128, 0, 0, 0, 0,
      // 顶行：不透明颜色、半透明背景色。
      248, 238, 212, 255, 124, 119, 106, 128,
    ])
    expect([...WebGLRenderer.prototype.toPixels.call(target)]).toEqual([
      248, 238, 212, 255, 247, 237, 211, 128,
      255, 0, 0, 128, 0, 0, 0, 0,
    ])
  })

  it('preserves tile readback coordinates and converts low/zero alpha without overflow', () => {
    const { target, readPixels } = renderer(20, 30, [1, 0, 1, 1, 4, 8, 12, 0])
    const pixels = WebGLRenderer.prototype.toPixels.call(target, 3, 4, 2, 1)
    expect(readPixels).toHaveBeenCalledWith(3, 25, 2, 1, 6408, 5121, expect.any(Uint8Array))
    expect([...pixels]).toEqual([255, 0, 255, 1, 0, 0, 0, 0])
  })
})
