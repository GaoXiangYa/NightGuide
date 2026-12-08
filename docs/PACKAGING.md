# 三端真机打包 / 安装

> 更新时间：2026-12-09  
> H5/PWA 已构建并验证离线；**Android debug APK 已用 Capacitor WebView 壳产出并在模拟器验证**；iOS / HarmonyOS 原生安装包尚未产出。

## 一、先说明当前环境

本仓库在 **Ubuntu 24.04** 上开发，已确认本机没有：

- HBuilderX
- Android SDK / adb / gradle / javac（只有 JRE）
- Xcode（iOS 只能在 macOS 上构建）
- DevEco Studio（HarmonyOS 构建依赖它）

这台机器**无法直接生成官方 uni-app 的 `.apk` / `.ipa` / `.hap`**。这不是项目配置问题，是跨平台工具链限制。  
本次已用 **Capacitor + Android SDK** 生成 Android WebView 壳 APK（见下文），它不是 HBuilderX 的 uni-app 原生离线包。

现阶段真机可用路径有两条：

1. **立即用：PWA**（iPhone / Android / HarmonyOS 浏览器都能“添加到主屏幕”，离线可用）
2. **正式包：到有工具链的 Windows/macOS 机器上打包**（步骤见下）

---

## 二、本次已产出的 Android APK（WebView 壳）

文件：`release/nightguide-android-debug-0.1.0.apk`

- 包名：`com.gaoxiang.nightguide`
- 版本：`0.1.0` / versionCode `100`
- minSdk 23，targetSdk 34，compileSdk 35
- 使用 Capacitor 7 把 `dist/build/h5` 打进 WebView
- debug 签名，可直接侧载安装；不能直接上架
- 模拟器已验证：首页、搜索、药物列表/详情、复制剂量、硬件返回、断网冷启动

### 重新构建

```bash
pnpm install
pnpm build:h5
cd android-shell
npm install
npx cap copy android
npx cap sync android
cd android
./gradlew assembleDebug
# 产物：android/app/build/outputs/apk/debug/app-debug.apk
```

要求：JDK 21、Android SDK Platform 35 / Build-Tools 35.0.0、Gradle 8.11.1。

### 限制

- 这是 WebView 壳，不是 uni-app 原生离线包；没有原生插件能力。
- 当前是 debug 证书，正式分发需要生成 release keystore 并改 `signingConfigs`。
- iOS / HarmonyOS 仍需各自的官方工具链，不能用这个壳替代。

## 三、立即在真机使用：PWA

### 构建

```bash
pnpm install
pnpm build:h5
```

产物在 `dist/build/h5`，包含：

- `manifest.webmanifest`
- `sw.js`（Service Worker）
- `icons/`（180 / 192 / 512 / maskable）
- 首次加载后会缓存 App Shell 和运行时静态资源

### 部署要求

- 必须通过 **HTTPS** 访问（`localhost` 除外），否则 Service Worker 不生效。
- 任意静态托管均可：Nginx、Caddy、GitHub Pages、Cloudflare Pages、对象存储等。
- 站点必须部署在**根路径** `/`，当前 `manifest` 和 Service Worker 使用绝对路径。
- 如果部署在子路径，需要同步修改 `manifest.webmanifest` 的 `start_url/scope`、`sw.js` 的缓存路径和 `index.html` 的资源路径。

### 手机安装

- **iPhone / iPad**：Safari 打开 → 分享 → “添加到主屏幕”。
- **Android**：Chrome 打开 → 菜单 → “安装应用”/“添加到主屏幕”。
- **HarmonyOS**：华为浏览器打开 → 菜单 → “添加到桌面”。

安装后从桌面图标启动，界面按独立 App 显示；首次联网加载后，断网仍可打开已缓存的页面。

### 本地预览（仅电脑）

```bash
pnpm build:h5
python3 -m http.server 5186 -d dist/build/h5
# http://127.0.0.1:5186
```

Service Worker 在 `localhost` 可用；手机通过局域网 IP 访问时是 HTTP，**不能**启用离线缓存。手机 PWA 测试请用 HTTPS 部署。

---

## 四、正式原生包（uni-app）

### 0. 先改三个占位值

| 位置 | 当前值 | 改成 |
| --- | --- | --- |
| `src/manifest.json` → `appid` | `__UNI__NIGHTGUIDE` | DCloud 开发者中心申请的真实 AppID |
| `src/manifest.json` → `app-harmony.distribute.bundleName` | `com.gaoxiang.nightguide` | 你的反向域名包名 |
| `package.json` / `manifest.json` 版本 | `0.1.0` / `100` | 你的版本号与 versionCode |

### 1. Android（HBuilderX）

环境：Windows/macOS + HBuilderX 4.24+ + DCloud 账号。

1. HBuilderX 打开项目根目录。
2. 确认 `manifest.json` 的 AppID、名称、版本、图标、启动图。
3. 发行 → **原生 App-云打包** → Android。
4. 配置 Android 包名、签名证书（`.keystore`）、别名、密码。
5. 选择“使用自有证书”或 DCloud 公共测试证书（仅测试）。
6. 产物：`.apk`（测试）或 `.aab`（上架）。
7. 真机安装后按下方清单验收。

> 没有 Android 签名证书时，可在本机用 `keytool` 生成；正式上架证书必须妥善备份。

### 2. iOS（HBuilderX + macOS）

环境：macOS + Xcode + Apple Developer 账号 + HBuilderX。

1. 在 Apple Developer 创建 App ID、发布证书、Provisioning Profile。
2. HBuilderX 打开项目，确认 `manifest.json` 的 Bundle ID（iOS 包名）与 App ID 一致。
3. 发行 → **原生 App-云打包** → iOS，上传 `.p12` 证书和 `.mobileprovision`。
4. 产物 `.ipa` 用 Transporter 上传 App Store Connect，先走 TestFlight。
5. 真机安装 TestFlight 版本验收。

> iOS 无法在 Linux/Windows 上完成签名与上架；必须 macOS + Apple 账号。

### 3. HarmonyOS NEXT（HBuilderX + DevEco Studio）

环境（以官方最新为准）：

- HBuilderX **4.24+**（只支持 Vue3）
- DevEco Studio **5.0.3.800+**（HBuilderX 4.81+ 要求 5.1.0.849+）
- HarmonyOS API 12+，模拟器建议 API 19/20+
- 华为开发者账号 + AGC 应用 + 签名证书/Profile

步骤：

1. HBuilderX → 工具 → 设置 → 运行配置，指定 DevEco Studio 路径。
2. 打开项目，确认 `app-harmony.distribute.bundleName` 与 AGC 包名一致。
3. 运行 → 运行到手机或模拟器 → **运行到鸿蒙**；首次会生成 `harmony-configs/`。
4. 真机需要配置调试证书；模拟器一般不需要。
5. 发行 → **App-Harmony-本地打包** → 配置发布证书 → 生成已签名 `.app` / `.hap`。
6. 按华为要求上传 AppGallery 审核。

官方文档：<https://uniapp.dcloud.net.cn/tutorial/harmony/runbuild.html>

---

## 五、真机验收清单

每端至少测一遍：

- [ ] 安装/启动，图标、名称、启动图正确
- [ ] 首次启动有免责声明/专业身份提示（待补）
- [ ] 搜「发烧怎么办」→ 只出「发热」
- [ ] 搜「胺碘酮」→ 药物优先，片剂/泵入两条
- [ ] 详情页锚点、返回、底部安全区
- [ ] 复制医嘱/剂量到系统剪贴板
- [ ] 收藏、取消收藏，杀进程后仍保留
- [ ] 最近查看、清空
- [ ] 深色/浅色、三档字号
- [ ] 飞行模式/断网后仍能打开已缓存内容（PWA 或原生）
- [ ] 小屏（iPhone SE/安卓小屏）与平板/折叠屏
- [ ] 系统字体放大后不截断
- [ ] 后台切换、锁屏再回前台
- [ ] 无崩溃、无白屏、无控制台报错

---

## 六、还需要你提供的东西

要真正打出三端包，需要其中一台机器 + 账号：

1. **Windows 或 macOS**，安装 HBuilderX；HarmonyOS 还要 DevEco Studio。
2. **DCloud AppID**（HBuilderX 云打包必需）。
3. **Android keystore**（或允许先用测试证书）。
4. **Apple Developer 账号 + 证书/Profile**（iOS）。
5. **华为开发者账号 + AGC 应用 + 证书/Profile**（HarmonyOS）。

如果把这些工具链放到一台 Windows 机器上，Android + HarmonyOS 可以先出；iOS 仍需要 macOS。

---

## 七、为什么不在 CI 里直接出三端包

- Android/iOS 的 uni-app 原生打包依赖 HBuilderX 云打包或本地离线 SDK，GitHub Actions 的 Ubuntu runner 没有 HBuilderX/Android SDK。
- iOS 需要 macOS runner + Apple 证书。
- HarmonyOS 需要 Windows/macOS + DevEco Studio + 华为签名。

CI 目前只适合做 H5 构建和产物归档（见 `.github/workflows/h5.yml`）。
