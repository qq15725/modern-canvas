## [0.27.24](https://github.com/qq15725/modern-canvas/compare/v0.27.23...v0.27.24) (2026-11-09)


### Bug Fixes

* **text:** 列表标记路径随主题解析 [@token](https://github.com/token) 颜色 ([b789961](https://github.com/qq15725/modern-canvas/commit/b78996157ff0010a2605b1f63a3a64e7c3c73374))
## 0.27.22 (2026-10-16)

- 支持视频原声的时间轴混音、音量与静音，完善播放器清理及有声导出兼容提示。
- 支持导出取消与音频内存预算，补齐循环、延时和序列化回归。

## [0.27.21](https://github.com/qq15725/modern-canvas/compare/v0.27.20...v0.27.21) (2026-09-14)


### Bug Fixes

* 修复半透明图形导出的黑边与接缝 ([5eb9840](https://github.com/qq15725/modern-canvas/commit/5eb984074c1f1aecbbb65f5146e9fe427d26805c))
## [0.27.20](https://github.com/qq15725/modern-canvas/compare/v0.27.19...v0.27.20) (2026-09-08)


### Bug Fixes

* 修复图片边缘串色并隔离平铺采样 ([f79d560](https://github.com/qq15725/modern-canvas/commit/f79d560512531fc2df67c610313d1c776204b306))
## [0.27.19](https://github.com/qq15725/modern-canvas/compare/v0.27.18...v0.27.19) (2026-09-07)


### Bug Fixes

* 修复字体加载后的字形纹理缓存 ([96f1abc](https://github.com/qq15725/modern-canvas/commit/96f1abcb83e176a0247ba38aed8f6d72ece07055))
## [0.27.18](https://github.com/qq15725/modern-canvas/compare/v0.27.17...v0.27.18) (2026-08-25)


### Bug Fixes

* **camera:** 修复缩放卡在小数步进边界 ([dac533b](https://github.com/qq15725/modern-canvas/commit/dac533b5f532f6d6dfb53a2a385c29e0e2c6238d))
## [0.27.17](https://github.com/qq15725/modern-canvas/compare/v0.27.16...v0.27.17) (2026-08-11)


### Bug Fixes

* **text:** prevent oversized raster texture memory growth ([c15d225](https://github.com/qq15725/modern-canvas/commit/c15d225fb8a2fc56ef753712aaa2bd8da9b561f3))
## [0.27.16](https://github.com/qq15725/modern-canvas/compare/v0.27.15...v0.27.16) (2026-08-03)


### Bug Fixes

* **shape:** honour an explicit viewBox instead of falling back to the bounding box ([7cfa30c](https://github.com/qq15725/modern-canvas/commit/7cfa30cd77550408e1d3e93a3f09edf11ed71820))
## [0.27.15](https://github.com/qq15725/modern-canvas/compare/v0.27.14...v0.27.15) (2026-07-31)


### Bug Fixes

* **gl:** clear batch accumulators when a flush has no vertices ([d5a5aa7](https://github.com/qq15725/modern-canvas/commit/d5a5aa709fe2174a82b99f06c318311afb3ac49f))
## [0.27.14](https://github.com/qq15725/modern-canvas/compare/v0.27.13...v0.27.14) (2026-07-31)


### Bug Fixes

* **context:** zero the effect channels for mesh batchables ([ac7fd0b](https://github.com/qq15725/modern-canvas/commit/ac7fd0b06be990230985378ce3bd22eb7aa151f4))
## [0.27.13](https://github.com/qq15725/modern-canvas/compare/v0.27.12...v0.27.13) (2026-07-30)


### Bug Fixes

* **math:** stop Aabb2D from recursing forever on non-finite values ([b8fa008](https://github.com/qq15725/modern-canvas/commit/b8fa008d15d13ca2c2cd9692930322e5a9f8e1d3))
## [0.27.12](https://github.com/qq15725/modern-canvas/compare/v0.27.11...v0.27.12) (2026-07-30)


### Bug Fixes

* **fill:** resolve `@token` theme colors on draw ([e1971fb](https://github.com/qq15725/modern-canvas/commit/e1971fb8e1b7d5edd15780ee7f2cd86ea11f6f68))
## [0.27.11](https://github.com/qq15725/modern-canvas/compare/v0.27.10...v0.27.11) (2026-07-27)


### Bug Fixes

* **video:** keep playback frames flowing to the canvas ([f272849](https://github.com/qq15725/modern-canvas/commit/f27284936a81a23c781810b4e803165b653587b8))
## [0.27.10](https://github.com/qq15725/modern-canvas/compare/v0.27.9...v0.27.10) (2026-07-23)
## [0.27.9](https://github.com/qq15725/modern-canvas/compare/v0.27.8...v0.27.9) (2026-07-20)


### Bug Fixes

* **text:** resolve theme tokens in fill/outline on the raster path ([4f1366f](https://github.com/qq15725/modern-canvas/commit/4f1366f3f2a266a4ac0de4149293adb350795e04))
## [0.27.8](https://github.com/qq15725/modern-canvas/compare/v0.27.7...v0.27.8) (2026-07-17)


### Bug Fixes

* **text:** resolve theme color tokens before texture rasterization ([5f7fc0e](https://github.com/qq15725/modern-canvas/commit/5f7fc0ef1e8e75b21a8e0f19ee55e5db2c999c86)), closes [#000000](https://github.com/qq15725/modern-canvas/issues/000000)
## [0.27.7](https://github.com/qq15725/modern-canvas/compare/v0.27.6...v0.27.7) (2026-07-16)


### Bug Fixes

* add Engine.flowEffect getter (accessor-pairs) + import order ([6893cec](https://github.com/qq15725/modern-canvas/commit/6893cec7e2bbb900f0c177c61483d64daa7dd2bb))


### Features

* externally configurable connection flow effect + theme-token outline color ([b836175](https://github.com/qq15725/modern-canvas/commit/b836175f4afbf7e5120e1db68b10365a7d2cca86))
## [0.27.6](https://github.com/qq15725/modern-canvas/compare/v0.27.5...v0.27.6) (2026-07-15)


### Features

* theme-aware semantic colors + tokenized drawboard background ([ba1daf5](https://github.com/qq15725/modern-canvas/commit/ba1daf52ee9fde50e1124d7401fa7ed37a632c2b))
## [0.27.5](https://github.com/qq15725/modern-canvas/compare/v0.27.4...v0.27.5) (2026-07-14)


### Bug Fixes

* **scroll:** sub-pixel tolerance in getScrollRange to avoid spurious scrollbars ([2bdc11b](https://github.com/qq15725/modern-canvas/commit/2bdc11be5fbce870e6a3edce291ed46336e2f31e))
## [0.27.4](https://github.com/qq15725/modern-canvas/compare/v0.27.3...v0.27.4) (2026-07-13)


### Bug Fixes

* **input:** don't hit-test children clipped out of an overflow container ([35a2b8a](https://github.com/qq15725/modern-canvas/commit/35a2b8a75e4a83e386bbf031efa3886214ce470d))
## [0.27.3](https://github.com/qq15725/modern-canvas/compare/v0.27.2...v0.27.3) (2026-07-13)


### Bug Fixes

* **flex:** keep a fixed-size auto-layout root's own size and guard NaN ([8bf4175](https://github.com/qq15725/modern-canvas/commit/8bf41756cd52cc47ecd62607efde9073f63e0c5e))
## [0.27.2](https://github.com/qq15725/modern-canvas/compare/v0.27.1...v0.27.2) (2026-07-13)


### Bug Fixes

* **flex:** keep an auto-layout root at its own position instead of (0,0) ([b8acc9c](https://github.com/qq15725/modern-canvas/commit/b8acc9cf74aab9aff8e830fe82e14b5f12bc052e))
## [0.27.1](https://github.com/qq15725/modern-canvas/compare/v0.27.0...v0.27.1) (2026-07-12)


### Bug Fixes

* **element:** make getGlobalObb scale-aware to match globalAabb ([7a3f4a0](https://github.com/qq15725/modern-canvas/commit/7a3f4a021f84acced9c0243c7453ccf29e5aef02))
# [0.27.0](https://github.com/qq15725/modern-canvas/compare/v0.26.3...v0.27.0) (2026-07-11)


### Bug Fixes

* **assets:** evict destroyed resources from the cache ([6df54d4](https://github.com/qq15725/modern-canvas/commit/6df54d469228963c40d61547b33a8e2fc5b5ffe7))


### Features

* **element:** contentOffset scrolling + engine-rendered scrollbars ([4636aaf](https://github.com/qq15725/modern-canvas/commit/4636aaf19c39700f965e04162d9757c011f97d25))
* **render:** shader effect slots, FXAA, static-frame batch reuse ([0656fc3](https://github.com/qq15725/modern-canvas/commit/0656fc3f82c01e14ae31f503192bf7c94da16cbd))


### Performance Improvements

* **element:** cache getScrollRange by geometryRevision ([9ba4a14](https://github.com/qq15725/modern-canvas/commit/9ba4a14a23f55d4ffd253fc927c9bafac76f5432))
## [0.26.3](https://github.com/qq15725/modern-canvas/compare/v0.26.2...v0.26.3) (2026-07-02)
## [0.26.2](https://github.com/qq15725/modern-canvas/compare/v0.26.1...v0.26.2) (2026-07-01)


### Bug Fixes

* include deformed glyph range in text element aabb ([876bc57](https://github.com/qq15725/modern-canvas/commit/876bc57cc96c3353a0f580f2dc115e8762cc15b3))
* route text with decoration/background/list markers off the atlas ([b42c848](https://github.com/qq15725/modern-canvas/commit/b42c848c64e31d38b22ef1d46d48ed646ae226b2))
## [0.26.1](https://github.com/qq15725/modern-canvas/compare/v0.26.0...v0.26.1) (2026-07-01)


### Bug Fixes

* exclude deformed text from the glyph atlas ([ffaf704](https://github.com/qq15725/modern-canvas/commit/ffaf704e2ccc4e5a0ea54d2f639acd638c860abc))
# [0.26.0](https://github.com/qq15725/modern-canvas/compare/v0.25.2...v0.26.0) (2026-06-30)


### Features

* glyph atlas text rendering ([2b0f279](https://github.com/qq15725/modern-canvas/commit/2b0f279721c297c7d6d25e8973c8b44ce4db2dca))
## [0.25.2](https://github.com/qq15725/modern-canvas/compare/v0.25.1...v0.25.2) (2026-06-29)
## [0.25.1](https://github.com/qq15725/modern-canvas/compare/v0.25.0...v0.25.1) (2026-06-29)
# [0.25.0](https://github.com/qq15725/modern-canvas/compare/v0.24.13...v0.25.0) (2026-06-28)


* refactor(element)!: scope image pipeline resolver to engine instance ([26831b7](https://github.com/qq15725/modern-canvas/commit/26831b745e5d2f1da774318a73a0f584313d5a28))


### BREAKING CHANGES

* the setImagePipelineResolver / getImagePipelineResolver
globals are removed; assign the engine instance's imagePipelineResolver.

Co-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>
## [0.24.13](https://github.com/qq15725/modern-canvas/compare/v0.24.12...v0.24.13) (2026-06-28)


### Bug Fixes

* **deps:** bump modern-idoc to ^0.12.2 ([936e28a](https://github.com/qq15725/modern-canvas/commit/936e28a2f18cc0b8940bf6cbf1b1afa4b61bb3f9))
## [0.24.12](https://github.com/qq15725/modern-canvas/compare/v0.24.11...v0.24.12) (2026-06-28)


* feat(element)!: bake image fill via injectable pipeline resolver ([70d20d7](https://github.com/qq15725/modern-canvas/commit/70d20d7da8d0fa398cfb4f45ce4a786aab31551b))


### BREAKING CHANGES

* remove built-in `bakeImageEffects` and
`foreground.effects` baking; image styling moves to pipelines, the
concrete effect pipeline now lives in the host (e.g. @mce/bigesj).

Co-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>
## [0.24.11](https://github.com/qq15725/modern-canvas/compare/v0.24.10...v0.24.11) (2026-06-26)


### Bug Fixes

* **export:** cap export tile size by the real drawing-buffer, not MAX_TEXTURE_SIZE ([49ec90e](https://github.com/qq15725/modern-canvas/commit/49ec90e4728ef5179bfd071bd1f6240a1ae828de))
## [0.24.10](https://github.com/qq15725/modern-canvas/compare/v0.24.9...v0.24.10) (2026-06-26)


### Bug Fixes

* **render:** reject render/renderPixels on export error and clamp size to >=1 ([014ae4b](https://github.com/qq15725/modern-canvas/commit/014ae4bfd677e866552db93c3e0ce1a9361f1c42))
## [0.24.9](https://github.com/qq15725/modern-canvas/compare/v0.24.8...v0.24.9) (2026-06-25)


### Bug Fixes

* **gl:** use active viewport matrix when rebinding scissor on render-target switch ([d6ed5a5](https://github.com/qq15725/modern-canvas/commit/d6ed5a5055214bc2d21e43cec1370540877de10b))
## [0.24.8](https://github.com/qq15725/modern-canvas/compare/v0.24.7...v0.24.8) (2026-06-24)


### Bug Fixes

* **render:** apply effects correctly on export ([f5ec86c](https://github.com/qq15725/modern-canvas/commit/f5ec86c8fd60827ccc09e5ad24fee818521011c2))
## [0.24.7](https://github.com/qq15725/modern-canvas/compare/v0.24.6...v0.24.7) (2026-06-24)


### Bug Fixes

* **export:** tile oversized image exports within GPU limits ([c5560dc](https://github.com/qq15725/modern-canvas/commit/c5560dc97f41819e8b55b4daf64a4d5fcd4e68d2))
## [0.24.6](https://github.com/qq15725/modern-canvas/compare/v0.24.5...v0.24.6) (2026-06-24)


### Features

* up deps ([a34d5e0](https://github.com/qq15725/modern-canvas/commit/a34d5e039a80431dc2e0b17ac13e646ff14f6dc8))
## [0.24.5](https://github.com/qq15725/modern-canvas/compare/v0.24.4...v0.24.5) (2026-06-24)


### Bug Fixes

* **timeline:** avoid NaN currentTime when looping a zero-length range ([7b5886f](https://github.com/qq15725/modern-canvas/commit/7b5886fe3abb986c8f7b7b286100394ab93b4c6d))
## [0.24.4](https://github.com/qq15725/modern-canvas/compare/v0.24.3...v0.24.4) (2026-06-24)


### Bug Fixes

* **gl:** restore parent scissor rect on pop for nested clipping ([320d052](https://github.com/qq15725/modern-canvas/commit/320d052738db6243895cbdccd3728be7f6d20957))
## [0.24.3](https://github.com/qq15725/modern-canvas/compare/v0.24.2...v0.24.3) (2026-06-23)


### Features

* **timeline:** own playback semantics (play/pause/advance, loop modes) ([3628479](https://github.com/qq15725/modern-canvas/commit/3628479b0fb6a6730681b4cc2e9ef295e599edf2))


### Performance Improvements

* **video:** pause off-screen / hidden video decoders ([91b6bd0](https://github.com/qq15725/modern-canvas/commit/91b6bd0c15d148319173915c4970f4e828e7ae82))
* **video:** play natively with drift correction instead of per-frame seek ([2b75806](https://github.com/qq15725/modern-canvas/commit/2b7580678eea827c3c0b6602470bb938c87c6334))
## [0.24.2](https://github.com/qq15725/modern-canvas/compare/v0.24.1...v0.24.2) (2026-06-23)
## [0.24.1](https://github.com/qq15725/modern-canvas/compare/v0.24.0...v0.24.1) (2026-06-21)


### Bug Fixes

* **element:** filter empty slots in Element2DComments toJSON/isValid ([7673b84](https://github.com/qq15725/modern-canvas/commit/7673b8450a2b2e08ddfcf68baf70010e06f6b067))
# [0.24.0](https://github.com/qq15725/modern-canvas/compare/v0.23.14...v0.24.0) (2026-06-21)


### Features

* **element:** add comments property backed by idoc comment threads ([6b9effd](https://github.com/qq15725/modern-canvas/commit/6b9effd6a44074e5b83dccbc2eb6974ac3f4595a))
## [0.23.14](https://github.com/qq15725/modern-canvas/compare/v0.23.13...v0.23.14) (2026-06-20)


### Features

* **scene:** standalone local clock for TimelineNode ([44eb48e](https://github.com/qq15725/modern-canvas/commit/44eb48e8f0b00e67589a776c40695677529009b6))
## [0.23.13](https://github.com/qq15725/modern-canvas/compare/v0.23.12...v0.23.13) (2026-06-20)


### Features

* **2d:** Mesh2D deformable textured mesh node ([ec04c70](https://github.com/qq15725/modern-canvas/commit/ec04c70b5bb8460756356901751e712ec2c0b06a))
* **2d:** TextureRect2D texture sub-region (atlas UV) ([72e392d](https://github.com/qq15725/modern-canvas/commit/72e392d3020f970567ac94390f6020c15d5c1d65))
## [0.23.12](https://github.com/qq15725/modern-canvas/compare/v0.23.11...v0.23.12) (2026-06-20)


### Bug Fixes

* **animation:** support CSS preset easing names and guard against NaN ([630121a](https://github.com/qq15725/modern-canvas/commit/630121a66182f455c7960b24d24795432b0f3726))
## [0.23.11](https://github.com/qq15725/modern-canvas/compare/v0.23.10...v0.23.11) (2026-06-17)
## [0.23.10](https://github.com/qq15725/modern-canvas/compare/v0.23.9...v0.23.10) (2026-06-16)


### Features

* **2d:** render offset-path motion animation (offsetPath/offsetDistance/offsetRotate) ([62e37b2](https://github.com/qq15725/modern-canvas/commit/62e37b218dd44b828c9b4987213e374b75297c4e))
## [0.23.9](https://github.com/qq15725/modern-canvas/compare/v0.23.8...v0.23.9) (2026-06-11)


### Bug Fixes

* **2d:** inset baked subject to keep stroke/offset visible on opaque images ([22bbc97](https://github.com/qq15725/modern-canvas/commit/22bbc9712c3e5c668100e058bc10a60907f4bc0e))
## [0.23.8](https://github.com/qq15725/modern-canvas/compare/v0.23.7...v0.23.8) (2026-06-11)


### Bug Fixes

* **2d:** composite foreground effect layers behind via destination-over and preload pattern fills ([0cc00c0](https://github.com/qq15725/modern-canvas/commit/0cc00c09b95dcb0aec3ad72f484bff37e6a7daf5))
## [0.23.7](https://github.com/qq15725/modern-canvas/compare/v0.23.6...v0.23.7) (2026-06-10)
## [0.23.6](https://github.com/qq15725/modern-canvas/compare/v0.23.5...v0.23.6) (2026-06-10)


### Bug Fixes

* **2d:** fall back to solid color when gradient size/angle is non-finite ([9fd18da](https://github.com/qq15725/modern-canvas/commit/9fd18da34e76a730aa2225cb7476f929473f76c8))
## [0.23.5](https://github.com/qq15725/modern-canvas/compare/v0.23.4...v0.23.5) (2026-06-06)


### Bug Fixes

* **2d:** always decode foreground bake source independently of texture.source ([8cd2f5c](https://github.com/qq15725/modern-canvas/commit/8cd2f5c9f0e79a44669e94274085d5b9d1ee3066))
## [0.23.4](https://github.com/qq15725/modern-canvas/compare/v0.23.3...v0.23.4) (2026-06-06)


### Bug Fixes

* **2d:** wrap baked foreground effects in Texture2D, not CanvasTexture ([a10569f](https://github.com/qq15725/modern-canvas/commit/a10569f8c7755394813c81c1dcc260af7cb94b91))
## [0.23.3](https://github.com/qq15725/modern-canvas/compare/v0.23.2...v0.23.3) (2026-06-06)


### Bug Fixes

* **2d:** decode an independent CPU copy for foreground effect baking ([d251c31](https://github.com/qq15725/modern-canvas/commit/d251c31878e28fe4f65b55e6028dce6d272a5e10))
## [0.23.2](https://github.com/qq15725/modern-canvas/compare/v0.23.1...v0.23.2) (2026-06-06)


### Bug Fixes

* **2d:** bake foreground effects from a CPU snapshot to avoid detached ImageBitmap ([393109b](https://github.com/qq15725/modern-canvas/commit/393109b6c6b74bbeccdcc0395083ffa3e23b5b4d))
## [0.23.1](https://github.com/qq15725/modern-canvas/compare/v0.23.0...v0.23.1) (2026-06-05)


### Bug Fixes

* **tooling:** use `pnpm vitest run` in the release pre-gate ([018c8de](https://github.com/qq15725/modern-canvas/commit/018c8deb8a34b384a80f2d9bbbf53d0366e6d13f))


### Features

* render Effect.filter and bake foreground.effects layers ([84a58ed](https://github.com/qq15725/modern-canvas/commit/84a58ed3f0c4793a745896b60a54bed6e7f0b8be))
# [0.23.0](https://github.com/qq15725/modern-canvas/compare/v0.22.0...v0.23.0) (2026-06-03)


### Bug Fixes

* **connection:** pick a stable side when routing around endpoint bboxes ([937e104](https://github.com/qq15725/modern-canvas/commit/937e104072eb34517a7c80684a116dc00c3d5ed4))
* **deps:** bump modern-path2d to 1.8.0 ([5e05aeb](https://github.com/qq15725/modern-canvas/commit/5e05aeb95d32f42be2bfe696a59e338275a64bed))
* **deps:** bump modern-path2d to 1.8.5 ([ea8cb76](https://github.com/qq15725/modern-canvas/commit/ea8cb76e64721fecdf736780ab449e7c3d0d24bb))
* **shape:** propagate path fillRule through the fill pipeline ([eec5f4b](https://github.com/qq15725/modern-canvas/commit/eec5f4bc318d0493d20f94929f6c46d536888321))


### Features

* **connection:** arrowheads, labels, and obstacle-aware routing polish ([44e05f0](https://github.com/qq15725/modern-canvas/commit/44e05f00ac9a52220c8622f0255101dd6023b81e))
* **drawboard:** expose dot grid colours and cover with tests ([b5beae6](https://github.com/qq15725/modern-canvas/commit/b5beae649d2f008c13ed2b7da7d3895fa23b6cb6))
* **renderer:** injectable WebGL2 context provider for headless ([45d2cca](https://github.com/qq15725/modern-canvas/commit/45d2cca3d59d74e29e07883ea0723391c061d673))
* **text:** expose deformation property on Element2DText ([632406f](https://github.com/qq15725/modern-canvas/commit/632406f2ded08bd4c15a3f9b632d1b5068bcc22d))
# [0.22.0](https://github.com/qq15725/modern-canvas/compare/v0.21.3...v0.22.0) (2026-05-29)


### Features

* **drawboard:** add dotDark checkerboard style for dark mode ([f7a75cf](https://github.com/qq15725/modern-canvas/commit/f7a75cf962179a18137a932a557796df34fcc7e4))
## [0.21.3](https://github.com/qq15725/modern-canvas/compare/v0.21.2...v0.21.3) (2026-05-27)


### Bug Fixes

* **connection:** keep orthogonal routing from folding back when anchors face away ([16fb238](https://github.com/qq15725/modern-canvas/commit/16fb238736e1335ee01e6f1831c0ededd72c051c))
## [0.21.2](https://github.com/qq15725/modern-canvas/compare/v0.21.1...v0.21.2) (2026-05-26)
## [0.21.1](https://github.com/qq15725/modern-canvas/compare/v0.21.0...v0.21.1) (2026-05-26)
# [0.21.0](https://github.com/qq15725/modern-canvas/compare/v0.20.1...v0.21.0) (2026-05-26)


### Features

* render charts via echarts (optional dependency) ([97847b3](https://github.com/qq15725/modern-canvas/commit/97847b3c5b71b384ce7161a8fe76ca9e571e1aac))
## [0.20.1](https://github.com/qq15725/modern-canvas/compare/v0.20.0...v0.20.1) (2026-05-24)


### Bug Fixes

* **ci:** resolve pnpm version conflict and publish access flag ([eb1a952](https://github.com/qq15725/modern-canvas/commit/eb1a9523dc658b37a7c87299edf25cda6ebea9ce))
# [0.20.0](https://github.com/qq15725/modern-canvas/compare/v0.19.1...v0.20.0) (2026-05-24)


### Features

* idoc table rendering and render performance optimizations ([15708d9](https://github.com/qq15725/modern-canvas/commit/15708d9f56542031e613ab6126f2b5219692eecc))
* render idoc charts ([38da268](https://github.com/qq15725/modern-canvas/commit/38da2689db49dbe9eced9e9344679c4677d6853c))
* support headless/SSR rendering ([a29c207](https://github.com/qq15725/modern-canvas/commit/a29c20724e69a4923ccd62e74242870d21859c61))
## [0.19.1](https://github.com/qq15725/modern-canvas/compare/v0.19.0...v0.19.1) (2026-05-23)
# [0.19.0](https://github.com/qq15725/modern-canvas/compare/v0.18.3...v0.19.0) (2026-05-23)


### Features

* hit-test shapes against real geometry ([84622dd](https://github.com/qq15725/modern-canvas/commit/84622dddc0ab7611a387c33294b35acc99bb16ea))
## [0.18.3](https://github.com/qq15725/modern-canvas/compare/v0.18.2...v0.18.3) (2026-05-21)


### Features

* connection routing modes (straight/orthogonal/curved) ([b9b13b8](https://github.com/qq15725/modern-canvas/commit/b9b13b8ee312d85f89025b2b2ae0fbb629dd88f3))
## [0.18.2](https://github.com/qq15725/modern-canvas/compare/v0.18.1...v0.18.2) (2026-05-20)


### Bug Fixes

* blank render — seed uniform shadow as "unset" so the first upload always runs ([70dad5d](https://github.com/qq15725/modern-canvas/commit/70dad5d5f9d9093985e3ddb3cf7106674fc5d8c8))
* correct WebGL renderer batching, resource lifecycle and state sync ([24ed3f9](https://github.com/qq15725/modern-canvas/commit/24ed3f9ee6c4c9abfb7e82d3ca4a22cf7d80ca12))
* infinite loop freezing first render in GlStateSystem.reset ([5a695b5](https://github.com/qq15725/modern-canvas/commit/5a695b5541fecf3763fd58067bc6c722e1a6a22f))
* run super._process before child sub-process so currentTime is fresh when fill/text read it (gif frames were off by one) ([6b7fccb](https://github.com/qq15725/modern-canvas/commit/6b7fccb6b3ab5a1be98c63562608f3aa78014566))


### Performance Improvements

* skip redundant uniform uploads via shadow compare and shared dirty-tracked groups ([dfa2f70](https://github.com/qq15725/modern-canvas/commit/dfa2f70e1aa09f82067cb08d770c8db7a78be21c))
## [0.18.1](https://github.com/qq15725/modern-canvas/compare/v0.18.0...v0.18.1) (2026-05-19)


### Bug Fixes

* ensure video frame is up-to-date when rendering keyframes ([ff49c88](https://github.com/qq15725/modern-canvas/commit/ff49c88ee995863b96043d8cd7537804de873e40))
# [0.18.0](https://github.com/qq15725/modern-canvas/compare/v0.17.2...v0.18.0) (2026-05-19)


### Bug Fixes

* ensure Video2D waits for first-frame seek and handle load reentrancy ([6c608ff](https://github.com/qq15725/modern-canvas/commit/6c608ffa8e89314b7571d3a81a94a3ebc7f20d1f))
## [0.17.2](https://github.com/qq15725/modern-canvas/compare/v0.17.1...v0.17.2) (2026-05-09)


### Features

* add connection support for Element2D and scene-level nodeMap ([020958b](https://github.com/qq15725/modern-canvas/commit/020958bd07a85ecbbda486c45e31b309cde75d5d))
* up deps ([d29ffb2](https://github.com/qq15725/modern-canvas/commit/d29ffb256c004777dede89a6f8e2132588762db3))
## [0.17.1](https://github.com/qq15725/modern-canvas/compare/v0.16.2...v0.17.1) (2026-05-08)


### Features

* up deps ([81220ec](https://github.com/qq15725/modern-canvas/commit/81220ec80626956798b5ac09067bf7a28adb4b95))
* up deps ([52e2eb1](https://github.com/qq15725/modern-canvas/commit/52e2eb1786925fe3c8e9394c685385f0d5eb5b2d))
# [0.17.0](https://github.com/qq15725/modern-canvas/compare/v0.16.2...v0.17.0) (2026-05-08)


### Features

* up deps ([20beaab](https://github.com/qq15725/modern-canvas/commit/20beaab987ee9180d86c16b60ea6f7ca3cf11f42))
## [0.16.2](https://github.com/qq15725/modern-canvas/compare/v0.16.1...v0.16.2) (2026-04-21)


### Bug Fixes

* render ([c3c1c3d](https://github.com/qq15725/modern-canvas/commit/c3c1c3d25c99a4b57cc83002155758b793f9a370))
* render ([265af9e](https://github.com/qq15725/modern-canvas/commit/265af9e30accd7fd7a5c1856d54e19269a9fc9a6))
## [0.16.1](https://github.com/qq15725/modern-canvas/compare/v0.16.0...v0.16.1) (2026-04-20)


### Features

* getRenderEngine ([63ed75f](https://github.com/qq15725/modern-canvas/commit/63ed75fd02257ed98f93d4e6ca44b806006a25a2))
* needsChunkReadPixels ([ef36c28](https://github.com/qq15725/modern-canvas/commit/ef36c281513276c850de375265127850261969c8))
# [0.16.0](https://github.com/qq15725/modern-canvas/compare/v0.15.9...v0.16.0) (2026-04-20)


### Features

* chunked render ([c43bb01](https://github.com/qq15725/modern-canvas/commit/c43bb016ebca4d06e41e09a5a6356b7f19bc041a))
## [0.15.9](https://github.com/qq15725/modern-canvas/compare/v0.15.8...v0.15.9) (2026-03-11)


### Features

* up deps ([7e8bde3](https://github.com/qq15725/modern-canvas/commit/7e8bde391c3ef5d565c4f596e787b8547071174b))
## [0.15.8](https://github.com/qq15725/modern-canvas/compare/v0.15.7...v0.15.8) (2026-03-03)


### Features

* Camera2D setZoomAtOrigin ([8a156f5](https://github.com/qq15725/modern-canvas/commit/8a156f56a8295e4190a0fe3607ba4ac4582255c1))
* Camera2D zoomIn / zoomOut ([2393afb](https://github.com/qq15725/modern-canvas/commit/2393afb5de95dab0aaa9dc04cab4a6ea18797710))



## [0.15.7](https://github.com/qq15725/modern-canvas/compare/v0.15.6...v0.15.7) (2026-03-03)


### Bug Fixes

* msaa ([1db1df6](https://github.com/qq15725/modern-canvas/commit/1db1df6c0304e52e7627a7f202511be66533f9e1))
* msaa ([8840060](https://github.com/qq15725/modern-canvas/commit/88400608ee96ddfc10f0314606d821423d412ac5))


### Features

* rename to WebGLRenderer ([9b735b1](https://github.com/qq15725/modern-canvas/commit/9b735b1fb2b573a3d7f257d80e1281e986185af2))
* rename to WebGLRenderer ([6353e4a](https://github.com/qq15725/modern-canvas/commit/6353e4abdc19dd7ffefb79cb8fa0178b3d30cf11))



## [0.15.6](https://github.com/qq15725/modern-canvas/compare/v0.15.5...v0.15.6) (2026-02-28)


### Bug Fixes

* batch render ([2da90fc](https://github.com/qq15725/modern-canvas/commit/2da90fcced613c3c4788414720a72c883e4e5e30))



## [0.15.5](https://github.com/qq15725/modern-canvas/compare/v0.15.4...v0.15.5) (2026-02-25)


### Features

* change default node name ([8013a32](https://github.com/qq15725/modern-canvas/commit/8013a32f1b96f5f072487b3d98f8bc0ebefe8e76))



## [0.15.4](https://github.com/qq15725/modern-canvas/compare/v0.15.3...v0.15.4) (2026-02-04)


### Bug Fixes

* Projection2D ([5607406](https://github.com/qq15725/modern-canvas/commit/5607406a68e98c8d7e63bd0b68430303c5c42ea7))



## [0.15.3](https://github.com/qq15725/modern-canvas/compare/v0.15.2...v0.15.3) (2026-02-04)


### Features

* up deps ([474bd7f](https://github.com/qq15725/modern-canvas/commit/474bd7f0ddd572be2e70c58e4409e9fb90350e2a))



## [0.15.2](https://github.com/qq15725/modern-canvas/compare/v0.15.1...v0.15.2) (2026-02-04)


### Features

* add Aabb2D.getCenter / Vector2.rotate ([030a31d](https://github.com/qq15725/modern-canvas/commit/030a31d6b5f50e56637dbcba2e2c03b84762c8f0))



## [0.15.1](https://github.com/qq15725/modern-canvas/compare/v0.15.0...v0.15.1) (2026-02-03)


### Bug Fixes

* destroy ([37933c7](https://github.com/qq15725/modern-canvas/commit/37933c77682089996d24dcf831d4a38b0067651b))



# [0.15.0](https://github.com/qq15725/modern-canvas/compare/v0.14.45...v0.15.0) (2026-02-03)


### Bug Fixes

* destroy ([0cb2db4](https://github.com/qq15725/modern-canvas/commit/0cb2db4ff7d9d4d97600b37f0f44fbaf91f88567))



## [0.14.45](https://github.com/qq15725/modern-canvas/compare/v0.14.44...v0.14.45) (2026-01-29)


### Bug Fixes

* style.rotate ([5c19bbf](https://github.com/qq15725/modern-canvas/commit/5c19bbfd0d5260fce2bba85c705c5ae86b110fb9))



## [0.14.44](https://github.com/qq15725/modern-canvas/compare/v0.14.43...v0.14.44) (2026-01-29)


### Bug Fixes

* style.overflow hidden ([f88fec0](https://github.com/qq15725/modern-canvas/commit/f88fec087146cd8c195bc52b12491f725419cd63))



## [0.14.43](https://github.com/qq15725/modern-canvas/compare/v0.14.42...v0.14.43) (2026-01-29)


### Bug Fixes

* removeChildren / globalTransform ([2fba711](https://github.com/qq15725/modern-canvas/commit/2fba711a24012130bc890c4f97eead3a9e0c2855))



## [0.14.42](https://github.com/qq15725/modern-canvas/compare/v0.14.41...v0.14.42) (2026-01-29)


### Bug Fixes

* animation ([5dfeaf8](https://github.com/qq15725/modern-canvas/commit/5dfeaf801c46a2083ef9ab8bc450b51ecfa375ab))
* bug ([0d60c3f](https://github.com/qq15725/modern-canvas/commit/0d60c3f0ad1dfc97d679f30dc01d2e2f3e5afbc3))
* relayout ([2fb8c4a](https://github.com/qq15725/modern-canvas/commit/2fb8c4a734fc427033640ae4947220608cbba21a))
* SceneTreeProperties ([0f2eac6](https://github.com/qq15725/modern-canvas/commit/0f2eac693a103354f9285d536fd5b74b4910af21))
* timeline ([0bbbd98](https://github.com/qq15725/modern-canvas/commit/0bbbd98d63058b531809df8a0bdf80670a0eb74c))
* timeline ([a78163d](https://github.com/qq15725/modern-canvas/commit/a78163d2cd8901fc97883979f77caf2ee393efb0))



## [0.14.41](https://github.com/qq15725/modern-canvas/compare/v0.14.40...v0.14.41) (2026-01-27)



## [0.14.40](https://github.com/qq15725/modern-canvas/compare/v0.14.39...v0.14.40) (2026-01-27)



## [0.14.39](https://github.com/qq15725/modern-canvas/compare/v0.14.38...v0.14.39) (2026-01-19)


### Bug Fixes

* Camera2D position ([743f05d](https://github.com/qq15725/modern-canvas/commit/743f05d136071e8662f679239745cb6f6c6d53e3))



## [0.14.38](https://github.com/qq15725/modern-canvas/compare/v0.14.37...v0.14.38) (2026-01-19)


### Bug Fixes

* autoDrawMode todo ([7cf0d81](https://github.com/qq15725/modern-canvas/commit/7cf0d810748f9c4fbcaf225803b2c855aed85f3b))



## [0.14.37](https://github.com/qq15725/modern-canvas/compare/v0.14.36...v0.14.37) (2026-01-19)


### Bug Fixes

* autoDrawMode todo ([1946d19](https://github.com/qq15725/modern-canvas/commit/1946d191a8f04f6f49f86cc42ec0bc784126eecc))



## [0.14.36](https://github.com/qq15725/modern-canvas/compare/v0.14.35...v0.14.36) (2026-01-13)


### Features

* rename Aabb2D overlapsOnAxis to overlap, containsPoint to contains ([8e4f4cd](https://github.com/qq15725/modern-canvas/commit/8e4f4cd179071ddf8a6e6e4b679a15e11f407d85))



## [0.14.35](https://github.com/qq15725/modern-canvas/compare/v0.14.34...v0.14.35) (2026-01-08)


### Bug Fixes

* text.outline ([c539c0d](https://github.com/qq15725/modern-canvas/commit/c539c0dda5d6177b7956818470f759c6cc0e588c))



## [0.14.34](https://github.com/qq15725/modern-canvas/compare/v0.14.33...v0.14.34) (2026-01-08)



## [0.14.33](https://github.com/qq15725/modern-canvas/compare/v0.14.32...v0.14.33) (2026-01-08)


### Bug Fixes

* shape ([a0bf07a](https://github.com/qq15725/modern-canvas/commit/a0bf07a62d37e0736b606a5247ab9021df32e889))
* text transformVertex ([cc9e8aa](https://github.com/qq15725/modern-canvas/commit/cc9e8aa8f053fb073cf932b693aa0c60f2b0ebe2))
* useTextureDraw ([431c18a](https://github.com/qq15725/modern-canvas/commit/431c18acbe5313e20f0282aa86c213ac812960f8))


### Features

* opz code ([463813d](https://github.com/qq15725/modern-canvas/commit/463813d307f5d52c081df4d0f8db49b5ceca7b86))



## [0.14.32](https://github.com/qq15725/modern-canvas/compare/v0.14.31...v0.14.32) (2026-01-07)


### Bug Fixes

* TimelineNode ([303f868](https://github.com/qq15725/modern-canvas/commit/303f8689adb3b02373f649daae9ae52d0b62e2eb))
* Video2D ([e894fe2](https://github.com/qq15725/modern-canvas/commit/e894fe29fdc11bb543df33460890a428d589b9aa))



## [0.14.31](https://github.com/qq15725/modern-canvas/compare/v0.14.30...v0.14.31) (2026-01-06)



## [0.14.30](https://github.com/qq15725/modern-canvas/compare/v0.14.29...v0.14.30) (2026-01-06)


### Bug Fixes

* style.opacity ([e454f35](https://github.com/qq15725/modern-canvas/commit/e454f35edf14ba71f5e1981d773e853942fc43e5))



## [0.14.30](https://github.com/qq15725/modern-canvas/compare/v0.14.29...v0.14.30) (2026-01-06)


### Bug Fixes

* style.opacity ([e454f35](https://github.com/qq15725/modern-canvas/commit/e454f35edf14ba71f5e1981d773e853942fc43e5))



## [0.14.29](https://github.com/qq15725/modern-canvas/compare/v0.14.28...v0.14.29) (2026-01-05)


### Bug Fixes

* text ([e201591](https://github.com/qq15725/modern-canvas/commit/e201591d70cd0312e259bf73caec22e0073e84b9))



## [0.14.28](https://github.com/qq15725/modern-canvas/compare/v0.14.27...v0.14.28) (2025-12-31)


### Bug Fixes

* cropRect ([c61ce33](https://github.com/qq15725/modern-canvas/commit/c61ce332b26a56dde7850e8c948baadf3f64b04f))



## [0.14.27](https://github.com/qq15725/modern-canvas/compare/v0.14.26...v0.14.27) (2025-12-31)


### Bug Fixes

* cropRect ([3dfe001](https://github.com/qq15725/modern-canvas/commit/3dfe001623125a1aecc8dee56d523a482f6b2491))



## [0.14.26](https://github.com/qq15725/modern-canvas/compare/v0.14.25...v0.14.26) (2025-12-30)


### Features

* rename innerText to textContent ([9d56098](https://github.com/qq15725/modern-canvas/commit/9d56098aee2f88f9ba4a5d48ee12ef9d04188dab))



## [0.14.25](https://github.com/qq15725/modern-canvas/compare/v0.14.24...v0.14.25) (2025-12-30)


### Bug Fixes

* style.filter / style.maskImage ([141ec36](https://github.com/qq15725/modern-canvas/commit/141ec362ad6260e3f6c2fb6a2139ad27ed9a1d89))



## [0.14.24](https://github.com/qq15725/modern-canvas/compare/v0.14.23...v0.14.24) (2025-12-30)


### Bug Fixes

* style.filter / style.maskImage ([edd02e5](https://github.com/qq15725/modern-canvas/commit/edd02e553cf529420c12a019f88b072026dcd261))
* style.maskImage ([626a655](https://github.com/qq15725/modern-canvas/commit/626a6551306326c122c5c1218c88cc54ee6cefff))
* timeline endTime ([0940fcf](https://github.com/qq15725/modern-canvas/commit/0940fcf29713e57e933e435b8c2398a7fe888a4b))


### Features

* Element2D prop setter ([eb9f5b2](https://github.com/qq15725/modern-canvas/commit/eb9f5b29da8c6e90656de6a8f8a962603b96b828))
* Element2DText add innerText computed prop ([a83eb62](https://github.com/qq15725/modern-canvas/commit/a83eb62eb786b54aba3e7efec40faa2d78404d71))
* up deps ([489a3d1](https://github.com/qq15725/modern-canvas/commit/489a3d13cef987005e8dc26d670c621ebd8b8422))



## [0.14.23](https://github.com/qq15725/modern-canvas/compare/v0.14.22...v0.14.23) (2025-12-28)


### Bug Fixes

* texture width height ([0527162](https://github.com/qq15725/modern-canvas/commit/0527162b0b8641034aea411750d22815ae76c882))



## [0.14.22](https://github.com/qq15725/modern-canvas/compare/v0.14.21...v0.14.22) (2025-12-26)


### Bug Fixes

* updateRenderable ([e40bbdd](https://github.com/qq15725/modern-canvas/commit/e40bbdd0146edd7b5b4fb356eb2641f27bcd09b2))



## [0.14.21](https://github.com/qq15725/modern-canvas/compare/v0.14.20...v0.14.21) (2025-12-25)


### Features

* performance ([9181c2a](https://github.com/qq15725/modern-canvas/commit/9181c2ab2c203b45ae991faaae1fbf1bf9997083))



## [0.14.20](https://github.com/qq15725/modern-canvas/compare/v0.14.19...v0.14.20) (2025-12-25)


### Features

* add el.text.getStringContent() method ([2fb9e93](https://github.com/qq15725/modern-canvas/commit/2fb9e93002c6cf023c948422110aaacc3a8ee2a6))
* add processable / renderable to replace canProcess / canRender ([5bdf2c6](https://github.com/qq15725/modern-canvas/commit/5bdf2c6649c71975cb1cb61c53d517d153901c57))
* up deps ([67cebca](https://github.com/qq15725/modern-canvas/commit/67cebca6e800ec8a6d3a82020c7a5628cf0c3299))



## [0.14.19](https://github.com/qq15725/modern-canvas/compare/v0.14.18...v0.14.19) (2025-12-17)


### Bug Fixes

* transform ([9b6f6da](https://github.com/qq15725/modern-canvas/commit/9b6f6da012044817da422a99df6cd2fa2f387cfe))



## [0.14.18](https://github.com/qq15725/modern-canvas/compare/v0.14.17...v0.14.18) (2025-12-16)


### Bug Fixes

* up deps ([5b38019](https://github.com/qq15725/modern-canvas/commit/5b3801983abe02646b3262f2f0d09e36f507537e))



## [0.14.17](https://github.com/qq15725/modern-canvas/compare/v0.14.16...v0.14.17) (2025-12-16)


### Features

* supports display flex ([e6b0248](https://github.com/qq15725/modern-canvas/commit/e6b02488f1ea7eacb4600821fd40b53d1888dc92))
* supports display flex ([70419ae](https://github.com/qq15725/modern-canvas/commit/70419aeaa8302932e82c924fdaa8266d61bd0bdb))



## [0.14.16](https://github.com/qq15725/modern-canvas/compare/v0.14.15...v0.14.16) (2025-12-15)


### Features

* add nodeEnter / nodeExit event to SceneTree ([fa201b4](https://github.com/qq15725/modern-canvas/commit/fa201b4f465436b8466ddc247fe5744c0991928b))



## [0.14.15](https://github.com/qq15725/modern-canvas/compare/v0.14.14...v0.14.15) (2025-12-15)


### Bug Fixes

* moveChild ([3dd84d8](https://github.com/qq15725/modern-canvas/commit/3dd84d818758d4bb3726b2580e6ad86a0ec047b5))



## [0.14.14](https://github.com/qq15725/modern-canvas/compare/v0.14.13...v0.14.14) (2025-12-15)


### Bug Fixes

* moveChild ([5cbd53c](https://github.com/qq15725/modern-canvas/commit/5cbd53c36e8d8a5fa02f64e177d572e669f52d40))



## [0.14.13](https://github.com/qq15725/modern-canvas/compare/v0.14.12...v0.14.13) (2025-12-15)


### Features

* remove moveChild event ([5114723](https://github.com/qq15725/modern-canvas/commit/51147239e8bd2ff9cdc3f016efa4865f98019a20))



## [0.14.12](https://github.com/qq15725/modern-canvas/compare/v0.14.11...v0.14.12) (2025-12-12)


### Features

* rename node event appendChild to addChild ([9b1dff0](https://github.com/qq15725/modern-canvas/commit/9b1dff0076735e37b72af0f17b1bcb2cecaf9ff6))



## [0.14.11](https://github.com/qq15725/modern-canvas/compare/v0.14.10...v0.14.11) (2025-12-12)


### Bug Fixes

* id / name default value ([b190931](https://github.com/qq15725/modern-canvas/commit/b190931ec9d3c31ee8a8455fbb7224897f0ad4c5))



## [0.14.10](https://github.com/qq15725/modern-canvas/compare/v0.14.9...v0.14.10) (2025-12-12)


### Bug Fixes

* requestRender ([dd8bfe3](https://github.com/qq15725/modern-canvas/commit/dd8bfe3eb71ce63bb3cfa48daa3cfbbfc60cbee5))



## [0.14.9](https://github.com/qq15725/modern-canvas/compare/v0.14.8...v0.14.9) (2025-12-11)


### Bug Fixes

* Aabb2D ([7a4abbc](https://github.com/qq15725/modern-canvas/commit/7a4abbc2f5a518d2910f9f521ded7f34dbd92728))



## [0.14.8](https://github.com/qq15725/modern-canvas/compare/v0.14.7...v0.14.8) (2025-12-11)


### Features

* Aabb2D / Obb2D ([78babba](https://github.com/qq15725/modern-canvas/commit/78babba7cae6b36087eeece4c295f2b0abc60d3a))



## [0.14.7](https://github.com/qq15725/modern-canvas/compare/v0.14.6...v0.14.7) (2025-12-11)


### Features

* rename Rectangle to Aabb2D ([4fb8bba](https://github.com/qq15725/modern-canvas/commit/4fb8bba690beb0459f65817d808e8226c3e0bd59))



## [0.14.6](https://github.com/qq15725/modern-canvas/compare/v0.14.5...v0.14.6) (2025-12-10)


### Features

* remove BaseElement2D ([a4b4bcf](https://github.com/qq15725/modern-canvas/commit/a4b4bcf118535375abc4fc365083e51a4366a7ca))
* remove BaseElement2D ([688e2d7](https://github.com/qq15725/modern-canvas/commit/688e2d77e6e0b784cbb8ca797ce1cd03f83e43da))
* rename Vector2Data to Vector2Like ([bc3c9ca](https://github.com/qq15725/modern-canvas/commit/bc3c9cae6e2d2dd5f89db43974adfc4b8e9defe1))



## [0.14.5](https://github.com/qq15725/modern-canvas/compare/v0.14.4...v0.14.5) (2025-12-09)


### Bug Fixes

* effect ([270c821](https://github.com/qq15725/modern-canvas/commit/270c821f4dd25e05d09fb66668e269ae39a91109))



## [0.14.4](https://github.com/qq15725/modern-canvas/compare/v0.14.3...v0.14.4) (2025-12-08)


### Bug Fixes

* scissor ([abf2d32](https://github.com/qq15725/modern-canvas/commit/abf2d32bb04e0872731ebc796c0e3c25713b2f96))



## [0.14.3](https://github.com/qq15725/modern-canvas/compare/v0.14.2...v0.14.3) (2025-12-08)


### Bug Fixes

* mask / texture ([57d52db](https://github.com/qq15725/modern-canvas/commit/57d52dbd3172a9848f9eba738e01ee68c002363a))



## [0.14.2](https://github.com/qq15725/modern-canvas/compare/v0.14.1...v0.14.2) (2025-12-06)


### Bug Fixes

* texSubImage2D ([0af45e8](https://github.com/qq15725/modern-canvas/commit/0af45e8bba655b9bf679d32b1d2c8ff49f006ab0))



## [0.14.1](https://github.com/qq15725/modern-canvas/compare/v0.14.0...v0.14.1) (2025-12-06)


### Bug Fixes

* viewport resize ([3ce0dd0](https://github.com/qq15725/modern-canvas/commit/3ce0dd08514b282ce689cd104e9f62ecb7e02705))



# [0.14.0](https://github.com/qq15725/modern-canvas/compare/v0.13.6...v0.14.0) (2025-12-06)


### Features

* upgrade WebGL render pipe ([f9eef2a](https://github.com/qq15725/modern-canvas/commit/f9eef2a2524e64173b63770296b13a4f76440efa))



## [0.13.6](https://github.com/qq15725/modern-canvas/compare/v0.13.5...v0.13.6) (2025-11-22)


### Bug Fixes

* outline viewport ([f2dab5d](https://github.com/qq15725/modern-canvas/commit/f2dab5d8675d9db68266e26cb045c175eb258677))



## [0.13.5](https://github.com/qq15725/modern-canvas/compare/v0.13.4...v0.13.5) (2025-11-22)


### Features

* ViewportTexture ([e347d89](https://github.com/qq15725/modern-canvas/commit/e347d89e0a0325182bfcf0da45b596d76b44e3c1))



## [0.13.4](https://github.com/qq15725/modern-canvas/compare/v0.13.3...v0.13.4) (2025-11-20)


### Bug Fixes

* stroke ([f0ff54a](https://github.com/qq15725/modern-canvas/commit/f0ff54aed619a8b7ac97ee191d3d684da198a911))



## [0.13.3](https://github.com/qq15725/modern-canvas/compare/v0.13.2...v0.13.3) (2025-11-18)


### Bug Fixes

* msaa ([3809e8e](https://github.com/qq15725/modern-canvas/commit/3809e8ea036e056baa64ce656f1554edb3df2e0f))



## [0.13.2](https://github.com/qq15725/modern-canvas/compare/v0.13.1...v0.13.2) (2025-11-17)


### Bug Fixes

* assets ([722f90b](https://github.com/qq15725/modern-canvas/commit/722f90b438ee1f9dc5a7d60809391865f93a21ef))



## [0.13.1](https://github.com/qq15725/modern-canvas/compare/v0.13.0...v0.13.1) (2025-11-11)


### Bug Fixes

* wheel zoom ([2a44c10](https://github.com/qq15725/modern-canvas/commit/2a44c105cf664c79fe953c9f83c81996b7104fc4))


### Features

* pixelate ([cd9744f](https://github.com/qq15725/modern-canvas/commit/cd9744fc43a594517d0832538ee6f2c020cb2ac6))
* watermark ([9e10015](https://github.com/qq15725/modern-canvas/commit/9e1001566fa89880c468b89d7d8d9fe169444a8e))
* watermark / checkerboardStyle ([5966c4c](https://github.com/qq15725/modern-canvas/commit/5966c4c8add0e93cba804cfdbedfa14636f530f5))



# [0.13.0](https://github.com/qq15725/modern-canvas/compare/v0.12.22...v0.13.0) (2025-11-06)


### Bug Fixes

* lottie loader ([ac508bf](https://github.com/qq15725/modern-canvas/commit/ac508bfe6ea9cad24b6503f68369900aeb8dba5c))
* position compensation after camera zoom ([f9f8c33](https://github.com/qq15725/modern-canvas/commit/f9f8c33fab80dc800e65c139a55acbd1246f11e9))


### Features

* up deps ([5d0fc07](https://github.com/qq15725/modern-canvas/commit/5d0fc078d04c239b8e829fe29cc1d23eddb7896f))



## [0.12.22](https://github.com/qq15725/modern-canvas/compare/v0.12.21...v0.12.22) (2025-11-04)


### Features

* up deps ([ae408fb](https://github.com/qq15725/modern-canvas/commit/ae408fbf1081d6136a0e4be29f7230ec38f5d841))



## [0.12.21](https://github.com/qq15725/modern-canvas/compare/v0.12.20...v0.12.21) (2025-11-02)


### Bug Fixes

* text ([614cae6](https://github.com/qq15725/modern-canvas/commit/614cae60b9413af26f5d8614a67ae02fbf175625))
* text ([c6064bf](https://github.com/qq15725/modern-canvas/commit/c6064bfc57ef6cf5e8a4c0ae1d665c4a98dde01d))
* text ([85c2d93](https://github.com/qq15725/modern-canvas/commit/85c2d93578b85ee83b8bf30f80c7c4d15400a47d))
* text ([7974889](https://github.com/qq15725/modern-canvas/commit/7974889f2a67a3f61694d05a40b892608c03e5c0))



## [0.12.20](https://github.com/qq15725/modern-canvas/compare/v0.12.19...v0.12.20) (2025-10-31)


### Bug Fixes

* assets load ([1817194](https://github.com/qq15725/modern-canvas/commit/1817194addf95ae1ccda3350b271aee2458228c1))


### Features

* up deps ([9bb859b](https://github.com/qq15725/modern-canvas/commit/9bb859b8b85bba87f7ace74677629ea6b4e454c8))



## [0.12.19](https://github.com/qq15725/modern-canvas/compare/v0.12.18...v0.12.19) (2025-10-29)


### Features

* up deps ([22f76b0](https://github.com/qq15725/modern-canvas/commit/22f76b0e38f50d950305e6e60976c1040a367c95))



## [0.12.18](https://github.com/qq15725/modern-canvas/compare/v0.12.17...v0.12.18) (2025-10-29)


### Features

* up deps ([c2a4a0c](https://github.com/qq15725/modern-canvas/commit/c2a4a0ca19e713020643a99e26ee193e3a4d71a4))



## [0.12.17](https://github.com/qq15725/modern-canvas/compare/v0.12.16...v0.12.17) (2025-10-29)


### Features

* up deps ([304bec6](https://github.com/qq15725/modern-canvas/commit/304bec6341363d7ecc0200822c14c039179951b2))



## [0.12.16](https://github.com/qq15725/modern-canvas/compare/v0.12.15...v0.12.16) (2025-10-29)


### Bug Fixes

* text rect ([8372f13](https://github.com/qq15725/modern-canvas/commit/8372f13aa5221afd3e2c92d6845ad8f42a69caa3))



## [0.12.15](https://github.com/qq15725/modern-canvas/compare/v0.12.14...v0.12.15) (2025-10-27)


### Bug Fixes

* text redraw ([0f69c32](https://github.com/qq15725/modern-canvas/commit/0f69c32b71876b0d6d549fe92d73fe7bd143ca45))



## [0.12.14](https://github.com/qq15725/modern-canvas/compare/v0.12.13...v0.12.14) (2025-10-24)


### Features

* add node2d.pivot / node2d.extraTransform ([d733792](https://github.com/qq15725/modern-canvas/commit/d73379254cc4e248c7b50691dbab63a20c47a561))



## [0.12.13](https://github.com/qq15725/modern-canvas/compare/v0.12.12...v0.12.13) (2025-10-24)


### Bug Fixes

* dep ([c1d97bb](https://github.com/qq15725/modern-canvas/commit/c1d97bb245e0d4747795012a2ecbb79c591c6ce2))



## [0.12.12](https://github.com/qq15725/modern-canvas/compare/v0.12.11...v0.12.12) (2025-10-24)


### Features

* assets.gifWorkerUrl ([bbd4d88](https://github.com/qq15725/modern-canvas/commit/bbd4d88886c0769ebd67c4a1e6ef1303d9ca066b))



## [0.12.11](https://github.com/qq15725/modern-canvas/compare/v0.12.10...v0.12.11) (2025-10-24)


### Bug Fixes

* animation ([eaa4cd2](https://github.com/qq15725/modern-canvas/commit/eaa4cd24a7abcd1c6301cdc716abd2c0a44113b7))


### Features

* fill.animatedTexture change to public ([b8d46c2](https://github.com/qq15725/modern-canvas/commit/b8d46c2a883d34d77036f1dc53d69d4341dea969))
* only esm ([4b435b2](https://github.com/qq15725/modern-canvas/commit/4b435b2535ecbc908589eb83e8dc6a296b1def8e))
* up deps ([2979142](https://github.com/qq15725/modern-canvas/commit/29791425685df58aca7a691d0cd305baa33482b5))



## [0.12.10](https://github.com/qq15725/modern-canvas/compare/v0.12.9...v0.12.10) (2025-10-23)


### Features

* Element2D.text.drawMode change to public prop ([daa53d1](https://github.com/qq15725/modern-canvas/commit/daa53d10989ae22a29aa1f89bdfec5176e25b2e0))



## [0.12.9](https://github.com/qq15725/modern-canvas/compare/v0.12.8...v0.12.9) (2025-10-23)


### Features

* add timeline.paused ([4f9d49e](https://github.com/qq15725/modern-canvas/commit/4f9d49e5cf8f2b390ac9c343070ddc65272387f8))
* render support keyframes ([75f00f2](https://github.com/qq15725/modern-canvas/commit/75f00f257f5856e814047a33f0a0648a1072e41a))



## [0.12.8](https://github.com/qq15725/modern-canvas/compare/v0.12.7...v0.12.8) (2025-10-23)


### Features

* add timeline.stoped ([98d6e97](https://github.com/qq15725/modern-canvas/commit/98d6e97f5783b5864016719c58b52f3c0833e947))



## [0.12.7](https://github.com/qq15725/modern-canvas/compare/v0.12.6...v0.12.7) (2025-10-23)


### Bug Fixes

* useTextureDraw ([66801ca](https://github.com/qq15725/modern-canvas/commit/66801ca00bab7852953cb3db695c4de55bf48227))



## [0.12.6](https://github.com/qq15725/modern-canvas/compare/v0.12.5...v0.12.6) (2025-10-23)


### Features

* text drawMode ([1ef2923](https://github.com/qq15725/modern-canvas/commit/1ef292387dbf8da1f71f67ce39a6e02e17fb72d6))



## [0.12.5](https://github.com/qq15725/modern-canvas/compare/v0.12.4...v0.12.5) (2025-10-23)


### Bug Fixes

* findAncestor ([9098de5](https://github.com/qq15725/modern-canvas/commit/9098de55729db89f619896809f7a98864b9e2a3f))
* findOne / findAll ([28fa3f1](https://github.com/qq15725/modern-canvas/commit/28fa3f17afc7920ed48b4988d225ed2469b13223))



## [0.12.4](https://github.com/qq15725/modern-canvas/compare/v0.12.3...v0.12.4) (2025-10-20)


### Bug Fixes

* text ([bce5293](https://github.com/qq15725/modern-canvas/commit/bce52938f3b71b230edda8e35df552eed114dcc7))



## [0.12.3](https://github.com/qq15725/modern-canvas/compare/v0.12.2...v0.12.3) (2025-10-20)


### Bug Fixes

* text ([4c921b4](https://github.com/qq15725/modern-canvas/commit/4c921b47cc03e2b6a7f42f3182da1c7001ddcb26))



## [0.12.2](https://github.com/qq15725/modern-canvas/compare/v0.12.1...v0.12.2) (2025-10-20)


### Bug Fixes

* text ([978eb80](https://github.com/qq15725/modern-canvas/commit/978eb804cd878c36c07737bdb3f091fd8219efec))



## [0.12.1](https://github.com/qq15725/modern-canvas/compare/v0.12.0...v0.12.1) (2025-10-20)


### Bug Fixes

* text ([8698e64](https://github.com/qq15725/modern-canvas/commit/8698e64c0fe736ad1ca50f31a10d0de2eac1c9fc))



# [0.12.0](https://github.com/qq15725/modern-canvas/compare/v0.11.0...v0.12.0) (2025-10-20)


### Features

* rm interaction ([17d1939](https://github.com/qq15725/modern-canvas/commit/17d193957b0148b85a9898fe7e228cfd0638b735))
* text ([e733ac6](https://github.com/qq15725/modern-canvas/commit/e733ac6d3c4e7ca07e13198fbdfcc30e017393e7))



# [0.11.0](https://github.com/qq15725/modern-canvas/compare/v0.10.3...v0.11.0) (2025-10-17)


### Features

* DrawboardEffect ([d8dfd6b](https://github.com/qq15725/modern-canvas/commit/d8dfd6b3d42a1c846ae9562dc300add5e6cad368))



## [0.10.3](https://github.com/qq15725/modern-canvas/compare/v0.10.2...v0.10.3) (2025-10-13)


### Bug Fixes

* render method ([3b6793b](https://github.com/qq15725/modern-canvas/commit/3b6793b509faefcfc88de46de4812113af9bf0b3))



## [0.10.2](https://github.com/qq15725/modern-canvas/compare/v0.10.1...v0.10.2) (2025-10-10)


### Bug Fixes

* meta ([beafee3](https://github.com/qq15725/modern-canvas/commit/beafee3f9497bf095968d01a95ef12a46f9a0d77))



## [0.10.1](https://github.com/qq15725/modern-canvas/compare/v0.10.0...v0.10.1) (2025-10-10)


### Features

* meta ([4d3d367](https://github.com/qq15725/modern-canvas/commit/4d3d36775f6ccdc358ffdeafb89592e2c4367208))



# [0.10.0](https://github.com/qq15725/modern-canvas/compare/v0.9.6...v0.10.0) (2025-10-09)


### Features

* up deps ([cf1337c](https://github.com/qq15725/modern-canvas/commit/cf1337cbca61595de086664d9faa20ab84b40cf6))



## [0.9.6](https://github.com/qq15725/modern-canvas/compare/v0.9.5...v0.9.6) (2025-09-24)


### Features

* msaa ([f4c896c](https://github.com/qq15725/modern-canvas/commit/f4c896c28c24757fa92187d5bcf04d3f856a8fde))



## [0.9.5](https://github.com/qq15725/modern-canvas/compare/v0.9.4...v0.9.5) (2025-09-18)


### Bug Fixes

* null pointer ([b2e4db2](https://github.com/qq15725/modern-canvas/commit/b2e4db28af46279b206fe9a55c6bd672dc12e507))



## [0.9.4](https://github.com/qq15725/modern-canvas/compare/v0.9.3...v0.9.4) (2025-09-18)


### Features

* Engine add fonts option ([f9b69fe](https://github.com/qq15725/modern-canvas/commit/f9b69feb9712a684e8cf2c1db1b58e2bf3c3228a))



## [0.9.3](https://github.com/qq15725/modern-canvas/compare/v0.9.2...v0.9.3) (2025-09-18)


### Features

* add CoreObject.json setter ([cb49420](https://github.com/qq15725/modern-canvas/commit/cb494201cfb29f1c2f3dffeb1cf0822cd4ee8860))



## [0.9.2](https://github.com/qq15725/modern-canvas/compare/v0.9.1...v0.9.2) (2025-09-18)


### Features

* up deps ([b6ab57b](https://github.com/qq15725/modern-canvas/commit/b6ab57bf66eac6f431241b308ec445b214ee250a))



## [0.9.1](https://github.com/qq15725/modern-canvas/compare/v0.9.0...v0.9.1) (2025-09-17)


### Features

* up deps ([909c883](https://github.com/qq15725/modern-canvas/commit/909c8833da3eeba91d66602680a904fe9bb42251))



# [0.9.0](https://github.com/qq15725/modern-canvas/compare/v0.8.10...v0.9.0) (2025-09-17)


### Features

* up deps ([49b9e7d](https://github.com/qq15725/modern-canvas/commit/49b9e7d2bd252ce0d8ce0b6e51df081b6ec7b441))



## [0.8.10](https://github.com/qq15725/modern-canvas/compare/v0.8.9...v0.8.10) (2025-09-12)


### Features

* fix children reactive ([65ce26a](https://github.com/qq15725/modern-canvas/commit/65ce26aabc7e18f07e9d083ad5580ea326eb80c2))



## [0.8.9](https://github.com/qq15725/modern-canvas/compare/v0.8.8...v0.8.9) (2025-09-11)


### Features

* add inputMode prop to Node ([3c4cd02](https://github.com/qq15725/modern-canvas/commit/3c4cd02c1a363e9e7c2111e546832c57d4190ea0))



## [0.8.8](https://github.com/qq15725/modern-canvas/compare/v0.8.7...v0.8.8) (2025-08-26)


### Bug Fixes

* engine.toCanvas support transparent ([102c527](https://github.com/qq15725/modern-canvas/commit/102c527167b61572dc9a0cd7d0ef66c27a0a02dd))



## [0.8.7](https://github.com/qq15725/modern-canvas/compare/v0.8.6...v0.8.7) (2025-08-25)


### Bug Fixes

* linearGradient ([6f0815c](https://github.com/qq15725/modern-canvas/commit/6f0815c8beea5ded97b6669772576a921db579d4))



## [0.8.6](https://github.com/qq15725/modern-canvas/compare/v0.8.5...v0.8.6) (2025-08-25)


### Bug Fixes

* text gradient ([4b6ec71](https://github.com/qq15725/modern-canvas/commit/4b6ec714184cdc9b3e19f5cb57ee79ace6611124))



## [0.8.5](https://github.com/qq15725/modern-canvas/compare/v0.8.4...v0.8.5) (2025-08-25)


### Bug Fixes

* text scale transform ([699d8fe](https://github.com/qq15725/modern-canvas/commit/699d8feec47cb7b14aa7b8a105dc757dadfae08c))



## [0.8.4](https://github.com/qq15725/modern-canvas/compare/v0.8.3...v0.8.4) (2025-08-25)


### Bug Fixes

* shape ([62307a9](https://github.com/qq15725/modern-canvas/commit/62307a9548650b6b8f4cb64be356408e1a09a88f))
* text scale transform ([ab165b6](https://github.com/qq15725/modern-canvas/commit/ab165b6abe0a9a33df9f53ac18eb57e796fd25c1))



## [0.8.3](https://github.com/qq15725/modern-canvas/compare/v0.8.2...v0.8.3) (2025-08-24)


### Features

* text outline ([a84d0d7](https://github.com/qq15725/modern-canvas/commit/a84d0d73dfd912fccd4759ab82de8c8df9f56cb8))
* text outline ([4499d9e](https://github.com/qq15725/modern-canvas/commit/4499d9eed6649b2cd693be2a0e1dd18506186cb2))



## [0.8.2](https://github.com/qq15725/modern-canvas/compare/v0.8.1...v0.8.2) (2025-08-22)


### Bug Fixes

* batch render color ([3baa59b](https://github.com/qq15725/modern-canvas/commit/3baa59b65298875bda2ef8081aa2c69c5a2a4291))



## [0.8.1](https://github.com/qq15725/modern-canvas/compare/v0.8.0...v0.8.1) (2025-08-21)


### Bug Fixes

* optional yoga-layout ([9c7372b](https://github.com/qq15725/modern-canvas/commit/9c7372b1702495a7da97b3c21dd0f9bfead15d92))



# [0.8.0](https://github.com/qq15725/modern-canvas/compare/v0.7.15...v0.8.0) (2025-08-21)


### Features

* batch render roundPixels / optional yoga-layout ([19fab3b](https://github.com/qq15725/modern-canvas/commit/19fab3bb138bddf16f76a47fdc2097990ac4b6ff))
* up deps ([fc0660a](https://github.com/qq15725/modern-canvas/commit/fc0660ac0602443459e1b53e08b6732d7ae1d17a))



## [0.7.15](https://github.com/qq15725/modern-canvas/compare/v0.7.14...v0.7.15) (2025-08-17)


### Features

* Camera2D toScreen / toGlobal ([2983b7f](https://github.com/qq15725/modern-canvas/commit/2983b7f0250ee1541b3c57f5aba4372593e33fc3))
* Camera2D toScreen / toGlobal ([c0f636e](https://github.com/qq15725/modern-canvas/commit/c0f636ed9a5a7498c4191254520047339a2cb7af))



## [0.7.14](https://github.com/qq15725/modern-canvas/compare/v0.7.13...v0.7.14) (2025-08-16)


### Features

* toLocal / toGlobal ([7792794](https://github.com/qq15725/modern-canvas/commit/7792794fadab824cfa35b1ad021fd77b01721cfa))



## [0.7.13](https://github.com/qq15725/modern-canvas/compare/v0.7.12...v0.7.13) (2025-08-15)


### Bug Fixes

* effects ([b697f19](https://github.com/qq15725/modern-canvas/commit/b697f193db8d40c2ed0825efe10946f0ca4e1e57))


### Features

* aabb obb ([53a2be6](https://github.com/qq15725/modern-canvas/commit/53a2be63f93bc46d640c419ed773516f43f18c48))



## [0.7.12](https://github.com/qq15725/modern-canvas/compare/v0.7.11...v0.7.12) (2025-08-01)


### Features

* Camera2D wheel key can be drag viewport when pressed ([757f58a](https://github.com/qq15725/modern-canvas/commit/757f58a3a3a4bfaedccbb32f886d42f98497328b))



## [0.7.11](https://github.com/qq15725/modern-canvas/compare/v0.7.10...v0.7.11) (2025-07-30)


### Features

* Camera2D drag move with space keydown ([3715629](https://github.com/qq15725/modern-canvas/commit/3715629c8980e22f3fdd8bb5817d173597b33126))
* Camera2D drag move with space keydown ([b70c7c1](https://github.com/qq15725/modern-canvas/commit/b70c7c17524a21dce5bc9359d747d9c74da4a1d3))
* Camera2D drag move with space keydown ([d22a6d9](https://github.com/qq15725/modern-canvas/commit/d22a6d920b7d442e1515516d1709fc2afd67b1d0))
* outline lineCap lineJoin ([5d690f5](https://github.com/qq15725/modern-canvas/commit/5d690f5c861f2b868c2147b8bc44efbf62b9d304))



## [0.7.10](https://github.com/qq15725/modern-canvas/compare/v0.7.9...v0.7.10) (2025-07-25)



## [0.7.9](https://github.com/qq15725/modern-canvas/compare/v0.7.8...v0.7.9) (2025-07-23)


### Bug Fixes

* outline ([dfefbd7](https://github.com/qq15725/modern-canvas/commit/dfefbd76d053f6a2e3d7e1d1d1600b4fffafd3ea))



## [0.7.8](https://github.com/qq15725/modern-canvas/compare/v0.7.7...v0.7.8) (2025-07-22)


### Bug Fixes

* text and path ([e3967d8](https://github.com/qq15725/modern-canvas/commit/e3967d88189c5ec7c6aa101241563fb37c13d895))



## [0.7.7](https://github.com/qq15725/modern-canvas/compare/v0.7.6...v0.7.7) (2025-07-19)



## [0.7.6](https://github.com/qq15725/modern-canvas/compare/v0.7.5...v0.7.6) (2025-07-18)


### Features

* input ([7e9a216](https://github.com/qq15725/modern-canvas/commit/7e9a21623d43d928ef5d2f9fdc94ce23beaa20ae))



## [0.7.5](https://github.com/qq15725/modern-canvas/compare/v0.7.4...v0.7.5) (2025-07-15)



## [0.7.4](https://github.com/qq15725/modern-canvas/compare/v0.7.3...v0.7.4) (2025-07-15)



## [0.7.3](https://github.com/qq15725/modern-canvas/compare/v0.7.2...v0.7.3) (2025-07-15)



## [0.7.2](https://github.com/qq15725/modern-canvas/compare/v0.7.1...v0.7.2) (2025-07-15)


### Bug Fixes

* fillWithShape ([1352682](https://github.com/qq15725/modern-canvas/commit/1352682c6be837863d5b3e9388c6836ff7308eb2))


### Features

* up deps ([b3ac886](https://github.com/qq15725/modern-canvas/commit/b3ac88634524e6963f1d9a282691a94f6cdf3b7e))



## [0.7.1](https://github.com/qq15725/modern-canvas/compare/v0.7.0...v0.7.1) (2025-07-14)


### Bug Fixes

* input ([1286615](https://github.com/qq15725/modern-canvas/commit/1286615fbfe24c1646183f450747ba9e6517c7c7))



# [0.7.0](https://github.com/qq15725/modern-canvas/compare/v0.6.13...v0.7.0) (2025-07-14)


### Features

* Camera2D ([367a8fa](https://github.com/qq15725/modern-canvas/commit/367a8fa97596129ff34e3bb0937581ba2191452f))



## [0.6.13](https://github.com/qq15725/modern-canvas/compare/v0.6.12...v0.6.13) (2025-07-11)


### Bug Fixes

* toJSON ([61d8d9c](https://github.com/qq15725/modern-canvas/commit/61d8d9c69b130583ab48df6d923cc52fc2ef20df))



## [0.6.12](https://github.com/qq15725/modern-canvas/compare/v0.6.11...v0.6.12) (2025-07-10)


### Features

* text fill outline ([fdd7fe3](https://github.com/qq15725/modern-canvas/commit/fdd7fe39f6136464213c4cc2a36daf410e03b864))



## [0.6.11](https://github.com/qq15725/modern-canvas/compare/v0.6.10...v0.6.11) (2025-07-09)


### Bug Fixes

* meta ([b1739d2](https://github.com/qq15725/modern-canvas/commit/b1739d2aa86c1fa4f574e961b7f70642d8691552))



## [0.6.10](https://github.com/qq15725/modern-canvas/compare/v0.6.9...v0.6.10) (2025-07-09)


### Bug Fixes

* text render ([0fa459e](https://github.com/qq15725/modern-canvas/commit/0fa459e64e8dbbe9ad8a85119d07067cf9e20e3a))



## [0.6.9](https://github.com/qq15725/modern-canvas/compare/v0.6.8...v0.6.9) (2025-07-06)


### Features

* opz perf ([e585fd8](https://github.com/qq15725/modern-canvas/commit/e585fd80e071206c9054b7706ce22176f426e4e8))



## [0.6.8](https://github.com/qq15725/modern-canvas/compare/v0.6.7...v0.6.8) (2025-07-06)


### Features

* opz perf ([1a3b262](https://github.com/qq15725/modern-canvas/commit/1a3b262ab9aec3fa1df59bd71e257fc2037327d8))



## [0.6.7](https://github.com/qq15725/modern-canvas/compare/v0.6.6...v0.6.7) (2025-07-05)


### Bug Fixes

* waitUntilLoad ([4c6b39b](https://github.com/qq15725/modern-canvas/commit/4c6b39b46bba91889f2b3852eab97aaa8d3bb82b))



## [0.6.6](https://github.com/qq15725/modern-canvas/compare/v0.6.5...v0.6.6) (2025-07-05)


### Features

* updep ([1d87464](https://github.com/qq15725/modern-canvas/commit/1d87464556642ba73d11e064c045a40ba3c8f673))



## [0.6.5](https://github.com/qq15725/modern-canvas/compare/v0.6.4...v0.6.5) (2025-07-04)


### Bug Fixes

* text ([08a10a9](https://github.com/qq15725/modern-canvas/commit/08a10a9f32ee8b26354005e556026d2ec6409b55))


### Features

* updep ([0f667fd](https://github.com/qq15725/modern-canvas/commit/0f667fdef7431823837290054d5dd0aae9df5f19))



## [0.6.4](https://github.com/qq15725/modern-canvas/compare/v0.6.3...v0.6.4) (2025-07-04)


### Bug Fixes

* size update ([9431485](https://github.com/qq15725/modern-canvas/commit/9431485132d33833c9b5bcae0bf9c975d05cb1bd))



## [0.6.3](https://github.com/qq15725/modern-canvas/compare/v0.6.2...v0.6.3) (2025-07-03)


### Bug Fixes

* meta ([8e253ae](https://github.com/qq15725/modern-canvas/commit/8e253ae2e99e2ae2d6136cff8f180b6e5e601e97))



## [0.6.2](https://github.com/qq15725/modern-canvas/compare/v0.6.1...v0.6.2) (2025-07-03)


### Bug Fixes

* toJSON ([621c5fc](https://github.com/qq15725/modern-canvas/commit/621c5fc41864e8b32d005096c6b3aaf5b90b44db))



## [0.6.1](https://github.com/qq15725/modern-canvas/compare/v0.6.0...v0.6.1) (2025-07-03)


### Bug Fixes

* rollback ([3be09b6](https://github.com/qq15725/modern-canvas/commit/3be09b670d802c762147cc2cf579aeb207b8eafc))



# [0.6.0](https://github.com/qq15725/modern-canvas/compare/v0.5.2...v0.6.0) (2025-07-02)


### Features

* toggle accessor decorator ([2fb9993](https://github.com/qq15725/modern-canvas/commit/2fb99939750d4d4192cefcef20f32b3baea0e2ad))



## [0.5.2](https://github.com/qq15725/modern-canvas/compare/v0.5.1...v0.5.2) (2025-06-30)


### Features

* text use path draw ([8aab236](https://github.com/qq15725/modern-canvas/commit/8aab2367e5b06746e354938994fb2d59b9543a74))



## [0.5.1](https://github.com/qq15725/modern-canvas/compare/v0.5.0...v0.5.1) (2025-06-26)


### Bug Fixes

* parseCSSTransform ([fc3ac15](https://github.com/qq15725/modern-canvas/commit/fc3ac15901886ccc50a6fd704a5ef9f0d779010d))



# [0.5.0](https://github.com/qq15725/modern-canvas/compare/v0.4.56...v0.5.0) (2025-06-26)


### Features

* updep ([d3b9900](https://github.com/qq15725/modern-canvas/commit/d3b9900a66692fbb0156340ee4cbc6c401aa886b))



## [0.4.56](https://github.com/qq15725/modern-canvas/compare/v0.4.55...v0.4.56) (2025-06-20)


### Bug Fixes

* updateGlobalTransform ([6e2fe5d](https://github.com/qq15725/modern-canvas/commit/6e2fe5df5c0e5ee425dbc59adb1989df26270a00))



## [0.4.55](https://github.com/qq15725/modern-canvas/compare/v0.4.54...v0.4.55) (2025-06-17)


### Bug Fixes

* event ([b80235b](https://github.com/qq15725/modern-canvas/commit/b80235bad423b090fda6be5dec2c9e129028efde))



## [0.4.54](https://github.com/qq15725/modern-canvas/compare/v0.4.53...v0.4.54) (2025-06-17)


### Bug Fixes

* svg load ([dbc5567](https://github.com/qq15725/modern-canvas/commit/dbc5567128cce8a54558fd6d60a748de34f73769))


### Features

* add enabled to Element2D object prop ([6211f60](https://github.com/qq15725/modern-canvas/commit/6211f60c8814238ac3bcaf47d5f2a62174c78479))



## [0.4.53](https://github.com/qq15725/modern-canvas/compare/v0.4.52...v0.4.53) (2025-06-12)


### Features

* updep ([f50807b](https://github.com/qq15725/modern-canvas/commit/f50807bac0fdbb06d230002b28179f562d67ec76))



## [0.4.52](https://github.com/qq15725/modern-canvas/compare/v0.4.51...v0.4.52) (2025-06-04)


### Bug Fixes

* requestRelayout / text vertTransform ([614a4ec](https://github.com/qq15725/modern-canvas/commit/614a4ec5eba5dc40ff869ea329d0f6184390ee07))



## [0.4.51](https://github.com/qq15725/modern-canvas/compare/v0.4.50...v0.4.51) (2025-06-03)


### Bug Fixes

* text render ([d84e314](https://github.com/qq15725/modern-canvas/commit/d84e3141bacaf9bbf055a1ee4b9bc79368516aba))



## [0.4.50](https://github.com/qq15725/modern-canvas/compare/v0.4.49...v0.4.50) (2025-05-28)


### Bug Fixes

* shape viewBox ([70e86ea](https://github.com/qq15725/modern-canvas/commit/70e86ea3d9c9b69dd104a52c7c12eb34466aed04))



## [0.4.49](https://github.com/qq15725/modern-canvas/compare/v0.4.48...v0.4.49) (2025-05-28)


### Bug Fixes

* shape render ([7627e5e](https://github.com/qq15725/modern-canvas/commit/7627e5eef4a058c2e754241a4349c844b38307cb))



## [0.4.48](https://github.com/qq15725/modern-canvas/compare/v0.4.47...v0.4.48) (2025-05-27)


### Bug Fixes

* shape paths ([742eded](https://github.com/qq15725/modern-canvas/commit/742eded000c03c78065c962e37a70f1fcb43647c))



## [0.4.47](https://github.com/qq15725/modern-canvas/compare/v0.4.46...v0.4.47) (2025-05-26)


### Bug Fixes

* relayout ([daa6b7a](https://github.com/qq15725/modern-canvas/commit/daa6b7af4417d120344fa7340f82feea8cc3ae67))



## [0.4.46](https://github.com/qq15725/modern-canvas/compare/v0.4.45...v0.4.46) (2025-05-26)


### Bug Fixes

* removeChild ([8baef2e](https://github.com/qq15725/modern-canvas/commit/8baef2eb48a1dbc47d721195043d4fe0d6087452))



## [0.4.45](https://github.com/qq15725/modern-canvas/compare/v0.4.44...v0.4.45) (2025-05-26)


### Bug Fixes

* meta ([507e937](https://github.com/qq15725/modern-canvas/commit/507e937f7f66970df9d183d4f83b98167497a7a1))



## [0.4.44](https://github.com/qq15725/modern-canvas/compare/v0.4.43...v0.4.44) (2025-05-26)


### Bug Fixes

* linearGradient angle ([f50f074](https://github.com/qq15725/modern-canvas/commit/f50f07417eba56cc094d85b598410421b512ffba))


### Features

* support children object ([c95c2ae](https://github.com/qq15725/modern-canvas/commit/c95c2ae428a2977810029beabd4c678b1578b508))
* support children object ([25586e6](https://github.com/qq15725/modern-canvas/commit/25586e60f846cf1fbdd20399abc6d802e997f581))
* support children object ([152d11f](https://github.com/qq15725/modern-canvas/commit/152d11f360edf32f80922c700a9bb851f9c7ea61))
* support meta prop ([0c2cc75](https://github.com/qq15725/modern-canvas/commit/0c2cc751e4de215606cbbd2e919f8e292ac18791))
* support resetProperties ([2919a2a](https://github.com/qq15725/modern-canvas/commit/2919a2a33cf6e1122f103397b8dfc03f21379f14))



## [0.4.43](https://github.com/qq15725/modern-canvas/compare/v0.4.42...v0.4.43) (2025-05-23)


### Bug Fixes

* fill transform ([e4f3724](https://github.com/qq15725/modern-canvas/commit/e4f3724700a66709359256ebdd5fbc3a0028c416))



## [0.4.42](https://github.com/qq15725/modern-canvas/compare/v0.4.41...v0.4.42) (2025-05-23)


### Bug Fixes

* build ([f81768d](https://github.com/qq15725/modern-canvas/commit/f81768db2b34cb2ca4d78dfda266d70faa7b3761))



## [0.4.41](https://github.com/qq15725/modern-canvas/compare/v0.4.40...v0.4.41) (2025-05-23)


### Features

* up idoc ([c258b3a](https://github.com/qq15725/modern-canvas/commit/c258b3ac822bc7e7508d49bb34bee8f90f1f0c88))
* up idoc ([dfb3dc2](https://github.com/qq15725/modern-canvas/commit/dfb3dc2dd2fce35b544fcc565c0eb28721dca61e))



## [0.4.40](https://github.com/qq15725/modern-canvas/compare/v0.4.39...v0.4.40) (2025-05-15)


### Bug Fixes

* Text2D ([b4518ee](https://github.com/qq15725/modern-canvas/commit/b4518ee0a73f6be037984afc858f16426cac7b31))



## [0.4.39](https://github.com/qq15725/modern-canvas/compare/v0.4.38...v0.4.39) (2025-05-15)


### Bug Fixes

* makeSkew ([983d875](https://github.com/qq15725/modern-canvas/commit/983d875446f6ebafc83957a5f6d403283509aada))
* text split ([fb3efe3](https://github.com/qq15725/modern-canvas/commit/fb3efe36e35628f73effc69c0e01541088266031))



## [0.4.38](https://github.com/qq15725/modern-canvas/compare/v0.4.37...v0.4.38) (2025-05-13)


### Bug Fixes

* scale3d transform ([85bca8f](https://github.com/qq15725/modern-canvas/commit/85bca8fe1643ee9a65c350424e35f7e91b23bc75))



## [0.4.37](https://github.com/qq15725/modern-canvas/compare/v0.4.36...v0.4.37) (2025-05-12)


### Features

* updep ([98611a3](https://github.com/qq15725/modern-canvas/commit/98611a3b68647e383193372ea9455b3cc9baad1a))



## [0.4.36](https://github.com/qq15725/modern-canvas/compare/v0.4.35...v0.4.36) (2025-05-10)


### Bug Fixes

* Infinity width by GradientTexture ([458d0f1](https://github.com/qq15725/modern-canvas/commit/458d0f1c1abd478da3168dae2fe8df02cd92de95))



## [0.4.35](https://github.com/qq15725/modern-canvas/compare/v0.4.34...v0.4.35) (2025-05-10)


### Features

* color support linear gradient ([1186900](https://github.com/qq15725/modern-canvas/commit/118690070caacf93e39f1f317960812bc2978a0b))



## [0.4.34](https://github.com/qq15725/modern-canvas/compare/v0.4.33...v0.4.34) (2025-05-09)


### Bug Fixes

* toJSON ([706c1a4](https://github.com/qq15725/modern-canvas/commit/706c1a496a8ed9709864b2c72473a286d4ad372f))



## [0.4.33](https://github.com/qq15725/modern-canvas/compare/v0.4.32...v0.4.33) (2025-05-09)


### Bug Fixes

* toJSON ([f297fec](https://github.com/qq15725/modern-canvas/commit/f297fec7e7ddde16898efe99bb93a7d50ea19c68))


### Features

* updep ([e556ac3](https://github.com/qq15725/modern-canvas/commit/e556ac34a6f0b8268a6d0107de889580f4be12c2))



## [0.4.32](https://github.com/qq15725/modern-canvas/compare/v0.4.31...v0.4.32) (2025-04-30)


### Bug Fixes

* `CanvasItem.requestRelayout` ([bc49ebe](https://github.com/qq15725/modern-canvas/commit/bc49ebe3fb30dff12ad48697e59c06dbd7da9f65))


### Features

* `node.forEach` rename to `node.forEachChild`, `node.deepForEach` rename to `node.forEachDescendant`, ([ac5e812](https://github.com/qq15725/modern-canvas/commit/ac5e8120175de85bb967672312d90016b939e75d))



## [0.4.31](https://github.com/qq15725/modern-canvas/compare/v0.4.30...v0.4.31) (2025-04-10)


### Features

* up deps ([5f974c5](https://github.com/qq15725/modern-canvas/commit/5f974c5f19ba974ab28127c45ece6fc65e0431ab))



## [0.4.30](https://github.com/qq15725/modern-canvas/compare/v0.4.29...v0.4.30) (2025-04-07)


### Features

* add background prop ([406f676](https://github.com/qq15725/modern-canvas/commit/406f676e1094bc535fb5b98cec43aa48e1df5142))
* export BaseElement2DBackground ([982a8c1](https://github.com/qq15725/modern-canvas/commit/982a8c14247010831a01eeb0c83f91e95c1c204a))
* foreground ([1f81aad](https://github.com/qq15725/modern-canvas/commit/1f81aad33cfa8e452a42b99f075bdba13c9fc740))



## [0.4.29](https://github.com/qq15725/modern-canvas/compare/v0.4.28...v0.4.29) (2025-04-02)


### Features

* expose text2D base ([8e84d4a](https://github.com/qq15725/modern-canvas/commit/8e84d4adc8bed9ce445db4e7599ec84615aa5549))
* expose text2D base ([937802d](https://github.com/qq15725/modern-canvas/commit/937802d49923bece1662f3402383a6e7ff5ce446))



## [0.4.28](https://github.com/qq15725/modern-canvas/compare/v0.4.27...v0.4.28) (2025-03-31)


### Bug Fixes

* Text2D bbox ([e4ff588](https://github.com/qq15725/modern-canvas/commit/e4ff588e79266efa1be7415566333ef58cf5ad7f))



## [0.4.27](https://github.com/qq15725/modern-canvas/compare/v0.4.26...v0.4.27) (2025-03-28)


### Bug Fixes

* GIF redraw ([2be0ad0](https://github.com/qq15725/modern-canvas/commit/2be0ad0bc66bd2572a5bc66c3f902e27f494adc7))
* Lottie2D redraw ([6ebfa6f](https://github.com/qq15725/modern-canvas/commit/6ebfa6f073078ef1c5e8a8473f2bdef3573a04d6))



## [0.4.26](https://github.com/qq15725/modern-canvas/compare/v0.4.25...v0.4.26) (2025-03-27)


### Bug Fixes

* borderRadius ([d1fe5e9](https://github.com/qq15725/modern-canvas/commit/d1fe5e999129723de944c95a68154989bdb0dc46))
* process interruption caused by abnormal color values ([256844b](https://github.com/qq15725/modern-canvas/commit/256844b64d339aba767a7f3c4e3af56e2a0e837b))



## [0.4.25](https://github.com/qq15725/modern-canvas/compare/v0.4.24...v0.4.25) (2025-03-22)


### Bug Fixes

* resize redraw ([fc966cd](https://github.com/qq15725/modern-canvas/commit/fc966cdba86f431332046f2e548da440cc952ee6))



## [0.4.24](https://github.com/qq15725/modern-canvas/compare/v0.4.23...v0.4.24) (2025-03-22)


### Bug Fixes

* geometry ([fb0a78e](https://github.com/qq15725/modern-canvas/commit/fb0a78e84f567de64e8759eca07bf05086870d78))


### Features

* supports tile and stretch options in image fill ([147d772](https://github.com/qq15725/modern-canvas/commit/147d7720cd0c7fb856bd9e952d1d9761d998e5ae))



## [0.4.23](https://github.com/qq15725/modern-canvas/compare/v0.4.22...v0.4.23) (2025-03-20)


### Features

* BaseElement2D supports geometry、fill、outline、text features ([ed7d71a](https://github.com/qq15725/modern-canvas/commit/ed7d71a9c55d0c371876105e29edc59ce5023a5f))



## [0.4.22](https://github.com/qq15725/modern-canvas/compare/v0.4.21...v0.4.22) (2025-03-19)


### Bug Fixes

* ZoomBlurEffect ([9ee9a9c](https://github.com/qq15725/modern-canvas/commit/9ee9a9cd24651e70710802747a0246be0da31118))


### Features

* BaseElement2D support outline ([f8a1ce8](https://github.com/qq15725/modern-canvas/commit/f8a1ce8a76795ed7956ebe0c1fd76b7d1840bc65))
* BaseElement2D support shadow ([62af23e](https://github.com/qq15725/modern-canvas/commit/62af23e56128da24156460a6ba418c53a7127bea))
* opz DropShadowEffect ([dfdb29e](https://github.com/qq15725/modern-canvas/commit/dfdb29e837a51d165b8318f88e0d0fbae9113f3c))



## [0.4.21](https://github.com/qq15725/modern-canvas/compare/v0.4.20...v0.4.21) (2025-03-18)


### Bug Fixes

* effect type ([8f5afed](https://github.com/qq15725/modern-canvas/commit/8f5afedac6c07b63ae3918df461b24ef51d86053))


### Features

* add DropShadowEffect ([ba1d366](https://github.com/qq15725/modern-canvas/commit/ba1d36663b27bcdf61a6b187600ba5432a57f631))
* add KawaseBlurEffect ([7730c6b](https://github.com/qq15725/modern-canvas/commit/7730c6bfec603da09e8d3996d92172088afd1cce))
* add OutlineEffect ([cdb06a5](https://github.com/qq15725/modern-canvas/commit/cdb06a5d356b80ab25a8e52180ce3f4fe23acd23))



## [0.4.20](https://github.com/qq15725/modern-canvas/compare/v0.4.19...v0.4.20) (2025-03-17)


### Bug Fixes

* engine.pixelRatio ([649605e](https://github.com/qq15725/modern-canvas/commit/649605e5483d216f88c34e259a7528c471c8f16b))



## [0.4.19](https://github.com/qq15725/modern-canvas/compare/v0.4.18...v0.4.19) (2025-03-14)


### Bug Fixes

* text render ([de56758](https://github.com/qq15725/modern-canvas/commit/de56758c222233a7928b6077aeb4d0a058c2b687))



## [0.4.18](https://github.com/qq15725/modern-canvas/compare/v0.4.17...v0.4.18) (2025-03-14)


### Bug Fixes

* animation reset ([42844e3](https://github.com/qq15725/modern-canvas/commit/42844e30a1f17a5a6e557f1800c1c0fff7e61a1e))



## [0.4.17](https://github.com/qq15725/modern-canvas/compare/v0.4.16...v0.4.17) (2025-03-14)


### Bug Fixes

* Transform2D ([ae976d3](https://github.com/qq15725/modern-canvas/commit/ae976d3aef0af281d47c5c49b222a982fc385992))



## [0.4.16](https://github.com/qq15725/modern-canvas/compare/v0.4.15...v0.4.16) (2025-03-13)


### Features

* add processSortMode ([3128e53](https://github.com/qq15725/modern-canvas/commit/3128e53ca9576dd0e62df50cfe7935608a1a641c))



## [0.4.15](https://github.com/qq15725/modern-canvas/compare/v0.4.14...v0.4.15) (2025-03-13)


### Bug Fixes

* animation ([49f6705](https://github.com/qq15725/modern-canvas/commit/49f6705a54d85e592734b8f1c051bcb695bde049))



## [0.4.14](https://github.com/qq15725/modern-canvas/compare/v0.4.13...v0.4.14) (2025-03-13)


### Bug Fixes

* animation ([aea6486](https://github.com/qq15725/modern-canvas/commit/aea6486835e0eeb80ea085be4b158979d8d3a884))



## [0.4.13](https://github.com/qq15725/modern-canvas/compare/v0.4.12...v0.4.13) (2025-03-11)


### Features

* up dep ([877dffc](https://github.com/qq15725/modern-canvas/commit/877dffcb88cee00d52ab487aec1a17b3fe6a41e5))



## [0.4.12](https://github.com/qq15725/modern-canvas/compare/v0.4.11...v0.4.12) (2025-03-06)


### Bug Fixes

* render ([9695a06](https://github.com/qq15725/modern-canvas/commit/9695a06858ff499109eb01e0964f2ef301e6618c))



## [0.4.11](https://github.com/qq15725/modern-canvas/compare/v0.4.10...v0.4.11) (2025-03-06)


### Features

* add rendering rendered event ([9421d1a](https://github.com/qq15725/modern-canvas/commit/9421d1a32e9ece81f884b2043de16a911ee63b6c))



## [0.4.10](https://github.com/qq15725/modern-canvas/compare/v0.4.9...v0.4.10) (2025-03-05)


### Bug Fixes

* timeline ([6467ed9](https://github.com/qq15725/modern-canvas/commit/6467ed9e78371a41d4af0898f56456a16994f63e))



## [0.4.9](https://github.com/qq15725/modern-canvas/compare/v0.4.8...v0.4.9) (2025-03-05)


### Features

* add time to RenderOptions ([41a19ae](https://github.com/qq15725/modern-canvas/commit/41a19ae237bed5a34dd56fcd15fb12a1cb0e85c3))
* add waitAndRender to engine ([d4708e2](https://github.com/qq15725/modern-canvas/commit/d4708e24571c4b26aa9cbff22984626093089368))
* rename SceneTree paused to processPaused ([493fce2](https://github.com/qq15725/modern-canvas/commit/493fce2a0df9ce3a50daed2c7d322399f2a974c9))



## [0.4.8](https://github.com/qq15725/modern-canvas/compare/v0.4.7...v0.4.8) (2025-03-05)


### Features

* add append prepend before after insertBefore method to Node ([6c0c2f0](https://github.com/qq15725/modern-canvas/commit/6c0c2f00ed54a73d90fc07315c35711488d56ddb))



## [0.4.7](https://github.com/qq15725/modern-canvas/compare/v0.4.6...v0.4.7) (2025-03-05)


### Bug Fixes

* relayout ([1e97102](https://github.com/qq15725/modern-canvas/commit/1e97102c9a3c67d413ce3e34ca861728e37ca682))
* repaint ([2521c02](https://github.com/qq15725/modern-canvas/commit/2521c0206c85f5201dab7808d51ac66796d9ba7f))



## [0.4.6](https://github.com/qq15725/modern-canvas/compare/v0.4.5...v0.4.6) (2025-03-04)


### Bug Fixes

* timeline ([5df06f4](https://github.com/qq15725/modern-canvas/commit/5df06f431302adef6b6fe38f9717d2aa9141ad10))


### Features

* add onBeforeRender by RenderOptions ([91f1f7e](https://github.com/qq15725/modern-canvas/commit/91f1f7e5665197038db15b181ea5bbc1d7d0189f))



## [0.4.5](https://github.com/qq15725/modern-canvas/compare/v0.4.4...v0.4.5) (2025-03-04)


### Bug Fixes

* waitUntilLoad ([80a9cf9](https://github.com/qq15725/modern-canvas/commit/80a9cf9511353c1ff745e3571c0d6a6890849fda))



## [0.4.4](https://github.com/qq15725/modern-canvas/compare/v0.4.3...v0.4.4) (2025-03-03)


### Bug Fixes

* srcRect ([c151bca](https://github.com/qq15725/modern-canvas/commit/c151bca35d1145a51a1759db630c8c9a692d7bbe))



## [0.4.3](https://github.com/qq15725/modern-canvas/compare/v0.4.2...v0.4.3) (2025-03-03)


### Bug Fixes

* mask rotation ([9cb7788](https://github.com/qq15725/modern-canvas/commit/9cb77887ea83dc1a7d202c7f94d966ec689fc57a))
* mask rotation ([22af922](https://github.com/qq15725/modern-canvas/commit/22af9222550c0dd93562c45221229e7fba3419fe))



## [0.4.2](https://github.com/qq15725/modern-canvas/compare/v0.4.1...v0.4.2) (2025-03-03)


### Bug Fixes

* Image2D style.filter ([feead93](https://github.com/qq15725/modern-canvas/commit/feead936d8ce0b1c2b31c965134465be5caac04c))



## [0.4.1](https://github.com/qq15725/modern-canvas/compare/v0.4.0...v0.4.1) (2025-03-03)


### Bug Fixes

* getRect ([08fecb3](https://github.com/qq15725/modern-canvas/commit/08fecb30050d8e2a3c0b982b7cf783b3da40ddf5))



# [0.4.0](https://github.com/qq15725/modern-canvas/compare/v0.3.3...v0.4.0) (2025-02-28)


### Bug Fixes

* render order ([d3b0562](https://github.com/qq15725/modern-canvas/commit/d3b0562ab5bedaaf634621dca7044ec714b8658e))
* typo ([18bec62](https://github.com/qq15725/modern-canvas/commit/18bec626c4217c469a730732f5d04ee1950628d0))


### Features

* add CSElement2D、FBElement2D、Element2D ([4d5a583](https://github.com/qq15725/modern-canvas/commit/4d5a583fa19d972eef0b54eb879d59948d855778))
* Image2D srcRect ([c81d5fd](https://github.com/qq15725/modern-canvas/commit/c81d5fd4819faff70230e2b39a7852ad7ceffd96))
* rename `destroy` to `free` ([cce791c](https://github.com/qq15725/modern-canvas/commit/cce791c3814db5ce206386767b3982fbb4c4d816))
* rename FlexboxLayout to FlexLayout ([6fa77f1](https://github.com/qq15725/modern-canvas/commit/6fa77f1898319246f44544286ac412ae49399cbe))
* srcRect ([5a551b6](https://github.com/qq15725/modern-canvas/commit/5a551b65d27b479f94b988467df1c4f03a2eb2be))
* up deps ([11b7918](https://github.com/qq15725/modern-canvas/commit/11b791801d605d9d2f63ddf7e28fad23f7f0064b))
* update ([1686edf](https://github.com/qq15725/modern-canvas/commit/1686edf1f3dd13d68cd4d7e26b7589c79bd15f45))



## [0.3.3](https://github.com/qq15725/modern-canvas/compare/v0.3.2...v0.3.3) (2025-01-21)


### Bug Fixes

* effect processMode ([0868a5f](https://github.com/qq15725/modern-canvas/commit/0868a5fc010bb980d5ada5c98c6f2ec64a291a7f))
* style.maskImage ([7cffa3f](https://github.com/qq15725/modern-canvas/commit/7cffa3fa78d48093050007fb9a08e5f797e453ee))


### Features

* rename `Image2DResource` to `AnimatedTexture` ([d66d69b](https://github.com/qq15725/modern-canvas/commit/d66d69b2d1ad6fc1545dabc3e9f19e7fe8ab39c0))
* TransformRect2D ([db9e8eb](https://github.com/qq15725/modern-canvas/commit/db9e8ebead25471fbc9d79627cbde17fb1e308db))



## [0.3.2](https://github.com/qq15725/modern-canvas/compare/v0.3.1...v0.3.2) (2025-01-20)


### Bug Fixes

* engine.start ([d7a7398](https://github.com/qq15725/modern-canvas/commit/d7a7398fdb9acd37b9ebecea515e7b11c61c364b))



## [0.3.1](https://github.com/qq15725/modern-canvas/compare/v0.3.0...v0.3.1) (2025-01-20)


### Bug Fixes

* eslint ([5c6b61b](https://github.com/qq15725/modern-canvas/commit/5c6b61b1796a4da31b504858b626ba47978c8231))
* setTree ([fbcb13d](https://github.com/qq15725/modern-canvas/commit/fbcb13dc66e4d299dae38fac657de75bb8f62924))



# [0.3.0](https://github.com/qq15725/modern-canvas/compare/v0.2.5...v0.3.0) (2025-01-20)


### Bug Fixes

* addSibling ([64a24c5](https://github.com/qq15725/modern-canvas/commit/64a24c5ffde7a6fe26c3097fbec212a831343156))


### Features

* add yoga-layout engine ([98807ef](https://github.com/qq15725/modern-canvas/commit/98807efcb8a44c6ebf4f4034f1b2e30d52c23852))
* rename `addChild` to `appendChild` ([eb5dbb8](https://github.com/qq15725/modern-canvas/commit/eb5dbb82acdef8bf53bf20494b6afd92e8606f3b))



## [0.2.5](https://github.com/qq15725/modern-canvas/compare/v0.2.4...v0.2.5) (2025-01-17)


### Bug Fixes

* Transition ([18ff11e](https://github.com/qq15725/modern-canvas/commit/18ff11ee4bd49332fdbd4102042e7bf197dec722))



## [0.2.4](https://github.com/qq15725/modern-canvas/compare/v0.2.3...v0.2.4) (2025-01-17)


### Features

* rename `Animation.animationMode` to `Animation.effectMode` ([e3dd342](https://github.com/qq15725/modern-canvas/commit/e3dd34245399753720d76379f38342698716674b))
* set Animation default processMode to pausable ([e9b54af](https://github.com/qq15725/modern-canvas/commit/e9b54af23e4c203f0456f352990f52ecfd5fc009))
* transitions ([43dd094](https://github.com/qq15725/modern-canvas/commit/43dd09461d6c06bef6e868234030bd4aabde73bf))



## [0.2.3](https://github.com/qq15725/modern-canvas/compare/v0.2.2...v0.2.3) (2025-01-17)


### Features

* support `style.maskImage`、`style.boxShadow` ([0e32b9d](https://github.com/qq15725/modern-canvas/commit/0e32b9d667d3ad9ee9c197dde98086785f3bd5fd))



## [0.2.2](https://github.com/qq15725/modern-canvas/compare/v0.2.1...v0.2.2) (2025-01-17)


### Bug Fixes

* _updateVisible ([8634746](https://github.com/qq15725/modern-canvas/commit/86347460df27ad587a584d934b574cd47cc72602))
* AnimationProperties type ([9e62e63](https://github.com/qq15725/modern-canvas/commit/9e62e637b11ad8751bff9465614b93fdb8590c57))


### Features

* add `XScrollBar`、`YScrollBar` gui node ([d87e975](https://github.com/qq15725/modern-canvas/commit/d87e975a5111e6e6a79c32363cc30a59167e19ab))



## [0.2.1](https://github.com/qq15725/modern-canvas/compare/v0.2.0...v0.2.1) (2025-01-17)


### Bug Fixes

* _updateOpacity ([6e3a9fb](https://github.com/qq15725/modern-canvas/commit/6e3a9fb6533aa6f79e8026596bc8aa2f919a696f))
* Control _updateRect ([441b05f](https://github.com/qq15725/modern-canvas/commit/441b05fd68749773bf95ce070c4c15c102866b58))



# [0.2.0](https://github.com/qq15725/modern-canvas/compare/v0.1.10...v0.2.0) (2025-01-16)


### Bug Fixes

* `Viewport` ([2851326](https://github.com/qq15725/modern-canvas/commit/2851326876a5b76c16e610862350b14e22d9734e))
* Audio ([82304da](https://github.com/qq15725/modern-canvas/commit/82304da9d715441884a7105de5549ce8cb953c74))
* color a ([a813405](https://github.com/qq15725/modern-canvas/commit/a813405c280f8a4ec1d2ba6a6d0773a83e15da40))
* rename `visibleProgress` to `timeProgress` ([14cf394](https://github.com/qq15725/modern-canvas/commit/14cf394d23637842977a49c08e6401d7daf3f295))
* style type ([a149a38](https://github.com/qq15725/modern-canvas/commit/a149a38f14c1fd02df51c0f95e94ea36de8c9034))
* type ([259c9dd](https://github.com/qq15725/modern-canvas/commit/259c9dd1a487ee95689e98577d7a988d975d6d9f))
* type ([3908f8b](https://github.com/qq15725/modern-canvas/commit/3908f8b3b3e5d2baa0966f2371edc0ef8f4b1bb7))


### Features

* add `play`、`stop`、`pause` methods to `Animation` ([5aca44f](https://github.com/qq15725/modern-canvas/commit/5aca44f8b9f39234f7773bef1867d964a7e948eb))
* add `Scalable2D` ([e636310](https://github.com/qq15725/modern-canvas/commit/e63631036af767f3678ecc5a64e471c64b5e682c))
* add `TimelineNode` ([8f0bc9e](https://github.com/qq15725/modern-canvas/commit/8f0bc9e4e9c0fa7e1ca4270663fb50677d556ef3))
* add `Viewport.valid` prop ([d858273](https://github.com/qq15725/modern-canvas/commit/d85827363968810a3f350fe816bd22c5ea7556d0))
* add border、outline feature ([5f002f0](https://github.com/qq15725/modern-canvas/commit/5f002f0a2d5a19ad3013c665da9bebcf0e141c3e))
* adjust directory structure ([5e0346b](https://github.com/qq15725/modern-canvas/commit/5e0346bc0ef22a2436b5be95f11d86c86b49298b))
* adjust directory structure ([d7e7b2a](https://github.com/qq15725/modern-canvas/commit/d7e7b2a080074c1c259294579235816e4fa4cf6d))
* adjust directory structure ([d329825](https://github.com/qq15725/modern-canvas/commit/d329825794ad7eb132741b839953b439b290e4e5))
* adjust directory structure ([a206ae5](https://github.com/qq15725/modern-canvas/commit/a206ae508c55475a051da94c03abd6544254c6bf))
* CanvasTexture ([0c0d623](https://github.com/qq15725/modern-canvas/commit/0c0d623c3fb29d7c36af6634f96010b0184fadc8))
* change node time logic ([17ea9c0](https://github.com/qq15725/modern-canvas/commit/17ea9c0219f7edaa43da0c4b1083bb1848100277))
* Editor2D ([9daf420](https://github.com/qq15725/modern-canvas/commit/9daf420f6e86f2ad37da7aad8b9001b32e7cedab))
* Editor2D ([748e856](https://github.com/qq15725/modern-canvas/commit/748e856d70d64f5f0a5d8d20895ccd7c7b7615b8))
* input event ([3818bd9](https://github.com/qq15725/modern-canvas/commit/3818bd98cadf5ffe1e865383d0da7f92575feef8))
* interactivity ([b3ea112](https://github.com/qq15725/modern-canvas/commit/b3ea1129f82ebd5cad812769c87de88076286c1c))
* rename `_onUpdateProperty` to `_updateProperty` ([8e7b5fd](https://github.com/qq15725/modern-canvas/commit/8e7b5fdb08cf45835dc5aa5e18d895bd8e0c13b5))
* rename `_onUpdateStyleProperty` to `_updateStyleProperty` ([283ce64](https://github.com/qq15725/modern-canvas/commit/283ce642b78f907f76febd2703b6405cdfc49a80))
* rename `Texture` to `Texture2D` ([0aa900e](https://github.com/qq15725/modern-canvas/commit/0aa900eca465946d286cf3fb731cf11e9a1b42d4))
* Ruler2D ([b33d0c8](https://github.com/qq15725/modern-canvas/commit/b33d0c88dd11227d3b8a393b87af1abac670be7e))
* ShadowEffect ([e9ba268](https://github.com/qq15725/modern-canvas/commit/e9ba26889e33867ffcad87878e8d1f1da1b003ba))
* ShadowEffect ([ddff50d](https://github.com/qq15725/modern-canvas/commit/ddff50def3cd9d2d1f0845b750e8b77f49ed6b91))



## [0.1.10](https://github.com/qq15725/modern-canvas/compare/v0.1.9...v0.1.10) (2025-01-09)


### Features

* up deps ([df05b62](https://github.com/qq15725/modern-canvas/commit/df05b6290657bdaf91a2963d7a727422967775d2))



## [0.1.9](https://github.com/qq15725/modern-canvas/compare/v0.1.8...v0.1.9) (2025-01-08)


### Features

* up deps ([c3c5712](https://github.com/qq15725/modern-canvas/commit/c3c571264d94d77b6dc3131b227c5c1a2261a0d1))



## [0.1.8](https://github.com/qq15725/modern-canvas/compare/v0.1.7...v0.1.8) (2025-01-08)


### Bug Fixes

* Text2D texture update ([2693165](https://github.com/qq15725/modern-canvas/commit/2693165d40a27fa2343739c565e91547038a56b5))



## [0.1.7](https://github.com/qq15725/modern-canvas/compare/v0.1.6...v0.1.7) (2025-01-08)


### Bug Fixes

* toRaw ([19f3ee7](https://github.com/qq15725/modern-canvas/commit/19f3ee764f6da3781f33e71243dc28a8b498f9b6))



## [0.1.6](https://github.com/qq15725/modern-canvas/compare/v0.1.5...v0.1.6) (2025-01-08)


### Bug Fixes

* add RawWeakMap fix Vue reactive object ([3ae8c54](https://github.com/qq15725/modern-canvas/commit/3ae8c54b5d2310eaf848b6cca77c10cbbefaa0f2))



## [0.1.5](https://github.com/qq15725/modern-canvas/compare/v0.1.4...v0.1.5) (2025-01-07)


### Bug Fixes

* CanvasContext ([554c39c](https://github.com/qq15725/modern-canvas/commit/554c39cf42debf60fa479883d1ca4840b17411bb))



## [0.1.4](https://github.com/qq15725/modern-canvas/compare/v0.1.3...v0.1.4) (2025-01-07)


### Bug Fixes

* CanvasContext ([1e42332](https://github.com/qq15725/modern-canvas/commit/1e423322b249abafd1c8b14392b4c1b093c05f92))



## [0.1.3](https://github.com/qq15725/modern-canvas/compare/v0.1.2...v0.1.3) (2025-01-07)


### Bug Fixes

* roundRect ([9529d2c](https://github.com/qq15725/modern-canvas/commit/9529d2c944e3919d89a79e4203b5ac90e1c9d80b))
* Text2D redraw ([587ead0](https://github.com/qq15725/modern-canvas/commit/587ead01275c9564ec80311392fd2cfdd2325ed1))


### Features

* up deps ([11ea528](https://github.com/qq15725/modern-canvas/commit/11ea5282a5c279f54971ed2ceda100f274480eab))



## [0.1.2](https://github.com/qq15725/modern-canvas/compare/v0.1.1...v0.1.2) (2025-01-03)


### Bug Fixes

* Text2D ([c6d396b](https://github.com/qq15725/modern-canvas/commit/c6d396b1a84f4740cc0d7820203d686687b0e760))



## [0.1.1](https://github.com/qq15725/modern-canvas/compare/v0.1.0...v0.1.1) (2025-01-03)


### Features

* merge Element2D to Node2D ([5548605](https://github.com/qq15725/modern-canvas/commit/5548605a97ce445d1c3e3510b8e85ed8771b60cc))



# [0.1.0](https://github.com/qq15725/modern-canvas/compare/v0.0.3...v0.1.0) (2025-01-02)


### Bug Fixes

* dir ([44eb6b6](https://github.com/qq15725/modern-canvas/commit/44eb6b6953a75fb0308e2cb6085573f67f9b3e72))
* dir ([8d1d86e](https://github.com/qq15725/modern-canvas/commit/8d1d86e4aee417f4ae2fed29e8971edf2f223a80))
* Text2D ([87ea82b](https://github.com/qq15725/modern-canvas/commit/87ea82b99fdea37b0b90732e97db0312ae0c3660))


### Features

* type fix ([c0c4827](https://github.com/qq15725/modern-canvas/commit/c0c4827e671c4507bf827aca9331812136b8ddf3))
* up deps ([4c4f02b](https://github.com/qq15725/modern-canvas/commit/4c4f02b771e422dfb8098bbe4179c33a57080c72))
* up deps ([9c17207](https://github.com/qq15725/modern-canvas/commit/9c172073f2235b78f834312719a786777b07e80c))
* up deps ([581d0ce](https://github.com/qq15725/modern-canvas/commit/581d0ce5617a34a7373404d269eeb02306be39c6))
* update ([53744a9](https://github.com/qq15725/modern-canvas/commit/53744a92c7c2a9c53e7834511bc6914b6c2ce079))



## [0.0.3](https://github.com/qq15725/modern-canvas/compare/v0.0.2...v0.0.3) (2023-05-19)


### Features

* backgroundColor ([83debbd](https://github.com/qq15725/modern-canvas/commit/83debbd90cf2b2960f59e89cde2e16f64b5c517c))
* support video node ([9ef48b1](https://github.com/qq15725/modern-canvas/commit/9ef48b13aedf96d4dd959b85820736dc0eae5b13))
* use ECS schema ([f67f25e](https://github.com/qq15725/modern-canvas/commit/f67f25eec14ff95b684ab12f201c1e4da1ca972b))



## [0.0.2](https://github.com/qq15725/modern-canvas/compare/v0.0.1...v0.0.2) (2023-04-10)


### Features

* material / shape ([b024eae](https://github.com/qq15725/modern-canvas/commit/b024eae1ebc36898de14be83d7d16fbf326504ac))
* node text plugin ([5d6b9de](https://github.com/qq15725/modern-canvas/commit/5d6b9dea031ec5efeda381c0187145225a5e2e61))
* selector2d ([fd4c080](https://github.com/qq15725/modern-canvas/commit/fd4c0802cc0cf7597b137941365d11efb4c294a1))
* transform plugin ([f481b2c](https://github.com/qq15725/modern-canvas/commit/f481b2ca25972f93ed32110f0da38e22ec54f754))
* WIP ([dd7a762](https://github.com/qq15725/modern-canvas/commit/dd7a762b8b9cc95969f1c59455e6f5e027d5d9a8))



## 0.0.1 (2023-04-04)



