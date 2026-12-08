# Android WebView 壳

这个目录不是 uni-app 原生工程，而是 **Capacitor 7 + Android WebView** 壳：

- 读取 `../dist/build/h5` 的 H5 产物
- 包名 `com.gaoxiang.nightguide`
- 生成可侧载的 debug APK
- 用于在 Android 真机上先跑起来；正式上架/原生能力请走 HBuilderX 的 uni-app 打包

## 当前产物

```text
android/app/build/outputs/apk/debug/app-debug.apk
```

已复制到仓库根目录：

```text
release/nightguide-android-debug-0.1.0.apk
```

## 本机环境（当前 Ubuntu）

| 组件 | 位置/版本 |
| --- | --- |
| JDK | `~/jdks/jdk21`（Temurin/OpenJDK 21） |
| Android SDK | `~/android-sdk`（platform 35, build-tools 35.0.0） |
| Gradle | `~/gradle-8.11.1` |
| SDK 配置 | `android/local.properties` |

`local.properties` 已被 Android 的 `.gitignore` 忽略，不会提交。

## 构建

```bash
# 1. 先构建 H5
cd ..
pnpm build:h5

# 2. 同步到 Android 工程
cd android-shell
npx cap copy android
npx cap sync android

# 3. 编译
cd android
export JAVA_HOME=$HOME/jdks/jdk21
export ANDROID_HOME=$HOME/android-sdk
./gradlew assembleDebug
```

如果 `./gradlew` 下载 Gradle 超时，可先下载 `gradle-8.11.1-all.zip` 并解压，使用本机 Gradle：

```bash
~/gradle-8.11.1/bin/gradle assembleDebug --no-daemon
```

## 发布签名

当前是 debug 签名，只能测试侧载。正式包需要：

```bash
keytool -genkeypair -v -keystore nightguide-release.jks \
  -alias nightguide -keyalg RSA -keysize 2048 -validity 10000
```

然后在 `android/app/build.gradle` 增加 `signingConfigs.release`，并生成 `assembleRelease`。

## 已知限制

- 没有原生推送、相机、蓝牙等插件；本项目目前也不需要。
- 硬件返回键已按页面层级处理：详情回列表、搜索回首页、首页退出。
- targetSdk 34 是为了避免 Android 15 强制 edge-to-edge 导致状态栏颜色异常；上架前再评估 target 35。
- WebView 壳不能替代 iOS/HarmonyOS 原生包。
