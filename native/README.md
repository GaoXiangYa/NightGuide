# native/

给 HBuilderX / DevEco / 应用商店用的静态素材。

| 文件 | 用途 |
| --- | --- |
| `icon-1024.png` | App 主图标（1024×1024，HBuilderX 图标生成器） |
| `splash-1242x2688.png` | 启动图（1242×2688，可按平台裁切） |
| `feature-graphic-1024x500.png` | 应用商店/推广图 |
| `icons/android-48/72/96/144/192.png` | Android launcher 各密度（可选用） |

## 使用方式

1. HBuilderX → `manifest.json` → App 图标/启动图，上传 `icon-1024.png` 与 `splash-1242x2688.png`，让 HBuilderX 自动生成各尺寸。
2. HarmonyOS：在 `manifest.json` 的 `app-harmony.distribute.icons` 中配置前景/背景图，或用 DevEco 的图标工具生成。
3. 应用商店：`feature-graphic-1024x500.png` 可作为 Google Play/华为应用市场的 feature graphic；App Store 需要另做 1290×2796 等截图。

## 注意

- 图标背景是深色，商店审核若要求透明/浅色背景，需要重新导出。
- 不要直接把 `icon-1024.png` 当 iOS AppIcon 的圆角版本；iOS 系统会自动裁圆角。
