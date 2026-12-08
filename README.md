# 夜班速查 · NightGuide

> 给医学生、规培生和值班医生的一本口袋书。  
> 搜「发烧怎么办」，直接看到：先排除什么、可能是什么、医嘱怎么开。

[![uni-app](https://img.shields.io/badge/uni-app-Vue3%20%2B%20TS-2b9939)](https://uniapp.dcloud.net.cn/)
[![platform](https://img.shields.io/badge/platform-iOS%20%7C%20Android%20%7C%20HarmonyOS-111)](https://uniapp.dcloud.net.cn/tutorial/harmony/intro.html)
[![offline](https://img.shields.io/badge/offline-yes-f2c879)]()

<img src="docs/screenshots/home.png" width="320" alt="夜班速查首页" />

## 这是什么

一个**离线、搜索优先**的临床速查工具，内容整理自郭庆主编《住院医师夜班宝典》（2022）。

- **口语化搜索**：`发烧怎么办`、`拉肚子`、`喘不上气`、`血钾高`、`睡不着`，也支持 `fashao` / `fs` 拼音。
- **症状 → 鉴别 → 医嘱**：每条内容按「床旁判断 / 鉴别诊断 / 按感染灶 / 处理原则 / 医嘱速查 / 注意」组织。
- **医嘱结构化**：药名、剂量、途径、频次分行展示，支持一键复制全部医嘱。
- **药物速查**：130 个第五章药物 + 17 个静脉泵配置，支持药名/商品名/拼音搜索；泵入方案标注体重、浓度、速度。
- **夜班友好**：默认深色、低眩光；支持浅色主题、三档字号；收藏和最近查看本地保存。
- **无需登录、无后端**：数据随包内置；原生端完全离线，H5 是纯静态页面（未内置 Service Worker）。

> 仅面向医疗专业人员。不能替代本院诊疗规范、药品说明书、临床指南和上级医师判断。

## 界面

| 搜索 | 条目 | 医嘱 |
| --- | --- | --- |
| <img src="docs/screenshots/search.png" width="240" /> | <img src="docs/screenshots/detail.png" width="240" /> | <img src="docs/screenshots/orders.png" width="240" /> |

| 全部条目 | 分类 | 浅色模式 |
| --- | --- | --- |
| <img src="docs/screenshots/browse-all.png" width="240" /> | <img src="docs/screenshots/category.png" width="240" /> | <img src="docs/screenshots/about-light.png" width="240" /> |

| 药物速查 | 药物搜索 | 泵入详情 |
| --- | --- | --- |
| <img src="docs/screenshots/drugs.png" width="240" /> | <img src="docs/screenshots/drug-search.png" width="240" /> | <img src="docs/screenshots/drug-detail.png" width="240" /> |

## 技术选型

| 层 | 选择 | 原因 |
| --- | --- | --- |
| 跨端框架 | **uni-app + Vue 3 + TypeScript** | 一套代码覆盖 iOS / Android / HarmonyOS NEXT，同时能直接跑 H5 预览 |
| 构建 | Vite 5 | 快，和 uni-app Vue3 官方模板一致 |
| 数据 | 本地 TypeScript 模块 | 无需后端、离线可用、可 review、可 diff |
| 搜索 | 纯前端中文检索 | 同义词 + 拼音 + 标题/别名/正文加权，零依赖 |
| 状态 | Vue ref + `uni.setStorageSync` | 收藏、最近查看、主题、字号都留在本机 |

**为什么不选 Flutter / React Native？**  
Flutter 官方不支持 HarmonyOS NEXT，需要 OpenHarmony 分支工具链；React Native 的鸿蒙适配也还在演进。uni-app 目前是“一套 Vue 代码 + HBuilderX 打包三端”最省事的路线，H5 还能直接当预览和 PWA 用。

## 快速开始

环境：Node 18+、pnpm 9+。

```bash
pnpm install
pnpm dev:h5        # http://localhost:5173
pnpm build:h5      # 产物在 dist/build/h5（含 PWA manifest + Service Worker）
pnpm type-check    # vue-tsc 类型检查
```

> `pnpm install` 可能会提示 `Ignored build scripts: esbuild...`。这是 pnpm 的构建脚本白名单提示，不影响本项目构建；`pnpm build:h5` 已实际验证通过。

### 真机安装（PWA）

`pnpm build:h5` 会把 `public/` 里的 PWA 文件复制到 `dist/build/h5`。部署到 **HTTPS** 静态站点后：

- iPhone/iPad：Safari 打开 → 分享 → 添加到主屏幕
- Android：Chrome → 菜单 → 安装应用/添加到主屏幕
- HarmonyOS：华为浏览器 → 菜单 → 添加到桌面

首次加载后会缓存 App Shell；断网后仍可打开已缓存内容。详细步骤和限制见 [docs/PACKAGING.md](docs/PACKAGING.md)。

## 目录结构

```text
.
├── src/
│   ├── pages/
│   │   ├── index/           # 首页：搜索入口、高频条目、系统分类
│   │   ├── search/          # 搜索结果 / 分类浏览 / 全部条目
│   │   ├── topic/           # 条目详情：鉴别、医嘱、注意、来源
│   │   ├── drugs/           # 药物速查列表 / 药物详情
│   │   ├── favorites/       # 收藏
│   │   └── about/           # 关于、主题、字号、免责声明
│   ├── components/
│   │   ├── BlockRenderer.vue   # 段落/列表/步骤/医嘱/警示/键值块
│   │   ├── SearchField.vue
│   │   ├── TopicCard.vue
│   │   ├── HighlightText.vue
│   │   └── TabBar.vue
│   ├── composables/
│   │   ├── prefs.ts         # 主题、字号
│   │   └── library.ts       # 收藏、最近查看
│   ├── data/
│   │   ├── categories.ts
│   │   ├── index.ts         # 汇总与按 id 查询
│   │   ├── topics/          # 症状知识库（按系统拆分）
│   │   └── drugs/           # 药物速查（formulary.ts + pumps.ts）
│   ├── utils/
│   │   ├── search.ts        # 症状检索：归一化、同义词、拼音、打分、摘要
│   │   └── drugSearch.ts    # 药物检索：药名/商品名/拼音/适应证
│   ├── types.ts
│   ├── pages.json
│   └── manifest.json
├── public/                  # PWA manifest、Service Worker、图标
├── native/                  # 原生打包用图标/启动图/商店图
├── android-shell/           # Capacitor Android WebView 壳（已出 debug APK）
├── docs/
│   ├── PACKAGING.md         # 三端打包/PWA 安装/验收清单
│   └── screenshots/
├── tools/extract_pdf.py     # 从 source.pdf 抽取按页文本（开发用）
├── data/                    # 抽取缓存，不参与运行时
└── source.pdf               # 原始 PDF，不提交到 Git
```

## 知识库

首版 **57 个条目**，覆盖原书第二章 43 节和第三章核心流程：

| 分类 | 条目 |
| --- | --- |
| 急症与休克 | 低血压、感染性休克、过敏性休克、低血容量性休克、心源性休克、心肺复苏（ACLS） |
| 心血管 | 高血压、胸痛、心动过速、心动过缓、急性左心衰 |
| 呼吸 | 呼吸困难、咯血、咳嗽咳痰、ARDS |
| 消化 | 上消化道出血、下消化道出血、恶心呕吐、腹泻、便秘、抑酸、保肝降酶、肠道功能紊乱 |
| 神经与精神 | 意识改变、头痛、失眠与镇静、自伤与自杀、营养神经 |
| 电解质 | 低钾、高钾、低钠、低镁、高镁、低钙、高钙、高磷 |
| 内分泌与代谢 | 低血糖、高血糖 / DKA、高尿酸 / 痛风、高脂血症、高渗高血糖状态（HHS） |
| 血液与凝血 | 贫血、低白细胞血症、低血小板血症 |
| 支持与姑息 | 静脉营养、增加免疫力、外涂药物、液体治疗、输液反应、临终与死亡 |
| 症状与用药 | 发热、疼痛、尿量减少、老年病人夜班处理、口腔溃疡、过敏与呃逆、解痉 |

每条数据都带 `source.pages`（原书页码）和 `source.chapter`，详情页底部展示来源。

### 药物速查

- **147 条**：130 个第五章药物（心内、呼吸、消化、肾内、内分泌、血液、神经、感染、ICU、泌尿/其他）+ 17 个第六章静脉泵方案。
- 支持药名、商品名、拼音和适应证搜索；例如 `胺碘酮`、`速尿`、`可达龙`、`andiantong`。
- 泵入条目给出配置公式、ml/h 与 µg/kg/min 的换算、滴定范围和监测要点；所有泵入均需双人核对体重/浓度/速度。
- 数据在 [src/data/drugs/formulary.ts](src/data/drugs/formulary.ts) 和 [src/data/drugs/pumps.ts](src/data/drugs/pumps.ts)。

### 数据整理流程

原始 PDF 共 245 页，实际包含两本书：前 166 页是《住院医师夜班宝典》，后面附了《临床速成宝典》。首版只整理前一本。

```bash
# 1. 把原始 PDF 放到项目根目录，命名为 source.pdf
python3 tools/extract_pdf.py
# 输出 data/raw/pages.json（按 PDF 页顺序的文本）

# 2. 对照原文，人工整理到 src/data/topics/*.ts
# 3. 在 src/data/index.ts 中汇总
# 4. pnpm type-check && pnpm dev:h5
```

抽取文本来自 PDF 自带的 OCR 文本层，常见问题：`0.9%` 被识别成 `0,9%`、`µg` 被识别成 `ug`、表格列错位。**所有剂量、途径、频次都经过人工对照原文整理；不确定的数字宁可删除，不猜。**

### 新增一个条目

```ts
// src/data/topics/general.ts
{
  id: "example",
  title: "示例症状",
  subtitle: "一句话抓手",
  aliases: ["口语说法", "别名"],
  pinyin: ["shili", "sl"],
  category: "general",
  tags: ["标签"],
  tldr: "床旁一句话。",
  redFlags: ["先排除的危险情况"],
  sections: [
    {
      id: "orders",
      title: "医嘱速查",
      blocks: [
        {
          type: "orders",
          groups: [
            {
              title: "处方 1",
              items: [{ name: "药名", detail: "剂量 + 途径 + 频次" }],
            },
          ],
        },
      ],
    },
  ],
  source: { pages: "5–6", chapter: "第二章 症状用药" },
  related: ["fever"],
}
```

然后在 `src/data/index.ts` 里加入对应数组即可；`related` 的 id 必须存在。

### 医学内容维护清单

- 剂量、途径、频次逐字对照原书；OCR 可疑处标注或删除，不靠记忆补。
- 原书处方与现代指南不一致时，保留原书并注明“按本院规范/指南执行”，不要把两者混成一个确定答案。
- 新增条目必须写 `source.pages`；无法定位页码的内容不要收。
- 更新后至少跑 `pnpm type-check` 和一次 H5 构建。

## 搜索实现

`src/utils/search.ts`：

1. **归一化**：去标点、去“怎么办/怎么处理/用什么药”等问句尾。
2. **同义词**：`发烧 → 发热`、`拉肚子 → 腹泻`、`喘不上气 → 呼吸困难`、`血钾高 → 高钾血症`、`睡不着 → 失眠与镇静` 等。
3. **拼音**：每个条目带无声调全拼和首字母，`fashao`、`fs` 都能命中。
4. **打分**：标题精确 > 别名精确 > 标题包含 > 别名包含 > 标签/正文；正文只作为弱匹配。
5. **兜底**：标题/别名都没命中时，返回正文相关的前 5 条，标记“正文相关”，避免搜“乳酸”时一片空白。
6. **摘要**：强匹配直接展示 `tldr`；弱匹配从正文中截取命中上下文，避免别名/标签被拼进摘要。

药物检索独立实现（`src/utils/drugSearch.ts`）：药名/商品名/别名/拼音/适应证；药名强命中时优先展示药物，不被症状正文里的弱匹配淹没。

示例：

```text
胺碘酮      → 胺碘酮（片剂）/ 胺碘酮（泵入）
速尿        → 呋塞米
发烧怎么办  → 发热
拉肚子      → 腹泻
喘不上气    → 呼吸困难
血钾高      → 高钾血症
fashao      → 发热
乳酸        → 感染性休克 / 低血压 / 发热 …（正文相关）
```

## 三端打包

> **状态**：H5/PWA 已验证；**Android debug APK 已产出并在模拟器验证**；iOS / HarmonyOS 原生包仍需 Windows/macOS + 对应 SDK。完整步骤、签名要求、真机验收清单见 [docs/PACKAGING.md](docs/PACKAGING.md)。

### Android APK（本次已产出）

```text
release/nightguide-android-debug-0.1.0.apk
```

- 包名 `com.gaoxiang.nightguide`，版本 `0.1.0`，minSdk 23 / targetSdk 34
- 使用 **Capacitor 7 + Android WebView** 打入现有 H5 产物
- debug 签名，可侧载；不能直接上架
- 已验证首页、搜索、药物列表/详情、复制剂量、硬件返回、断网冷启动

重新构建见 [android-shell/README.md](android-shell/README.md)。这不是 uni-app 原生离线包；正式上架仍建议走 HBuilderX。

### Android / iOS（uni-app 原生）

uni-app 的原生打包建议用 **HBuilderX**（不是命令行 `uni build`）：

1. 用 HBuilderX 4.24+ 打开项目根目录。
2. 在 `src/manifest.json` 中：
   - 把 `appid` 的 `__UNI__NIGHTGUIDE` 换成你在 DCloud 开发者中心申请的真实 appid；
   - 确认应用名称、版本号、图标、启动图。
3. Android：
   - 发行 → 原生 App-云打包 → Android；
   - 配置包名、签名证书（`.keystore`）、渠道；
   - 产物为 `.apk` / `.aab`。
4. iOS：
   - 准备 Apple Developer 账号、发布证书、Provisioning Profile；
   - 发行 → 原生 App-云打包 → iOS；
   - 产物为 `.ipa`，用 Transporter 上传 App Store Connect。
5. 上架前补齐隐私政策、备案（国内 Android 市场）、医疗类应用资质（如适用）。

### HarmonyOS NEXT

官方文档：[运行和发行](https://uniapp.dcloud.net.cn/tutorial/harmony/runbuild.html)

环境要求（以官方最新为准）：

- HBuilderX **4.24+**（鸿蒙只支持 Vue3）；
- DevEco Studio **5.0.3.800+**（HBuilderX 4.81+ 要求 5.1.0.849+）；
- 鸿蒙系统 API 12+，模拟器建议 API 19/20+；
- 在 HBuilderX「工具 → 设置 → 运行配置」里指定 DevEco Studio 路径。

打包步骤：

1. HBuilderX 打开项目；
2. `src/manifest.json` 的 `app-harmony.distribute.bundleName` 改成你自己的反向域名（当前占位 `com.gaoxiang.nightguide`）；
3. 运行 → 运行到手机或模拟器 → 运行到鸿蒙；首次运行会生成 `harmony-configs/`；
4. 发行 → **App-Harmony-本地打包**；
5. 配置签名（调试证书可自动申请；发布证书在 AGC 申请），生成已签名 `.app`/`.hap`；
6. 按华为要求上架 AppGallery。

### H5 / PWA

```bash
pnpm build:h5
# 把 dist/build/h5 部署到任意静态服务器
```

- 使用 hash 路由，静态托管不需要额外的 rewrite 规则。
- 当前是纯静态、无后端；数据在本地。
- PWA 已内置：`manifest.webmanifest` + `sw.js` + 图标；HTTPS 下可安装到桌面，首次加载后离线可用。
- 必须部署在根路径 `/`；子路径部署需同步修改 manifest/SW/资源路径。

## 已验证 / 未验证

**已验证**

- `pnpm build:h5` 成功（uni-app 编译器 5.34 / Vue3）。
- `pnpm type-check` 通过。
- H5 端到端手动验证：
  - 搜「发烧怎么办」只返回「发热」；
  - 搜「胺碘酮」优先返回药物条目（片剂 + 泵入），不再被症状正文淹没；
  - 详情页跳转、锚点定位、字号切换；
  - 收藏/取消收藏、本地持久化；
  - 复制医嘱到剪贴板；
  - 深色/浅色主题切换；
  - 药物列表、药名/商品名搜索、药物详情、复制剂量/泵入方案；
  - 分类浏览、全部条目、空结果兜底；
  - 浏览器控制台无报错。
- PWA：manifest 200、Service Worker 注册成功、缓存 11 个资源，断网刷新仍能打开首页。
- Android APK（模拟器 Android 15）：
  - 首页、药物列表 147 条、详情页正常；
  - 搜索「低钾」返回低钾血症；
  - 复制剂量成功，系统剪贴板出现内容；
  - 硬件返回：搜索页回首页，首页退出；
  - 飞行模式冷启动仍可打开。

**未验证 / 未包含**

- iOS / HarmonyOS 真机安装包（当前环境无 Xcode、DevEco Studio）。
- 全部 245 页的完整结构化（首版完成第二章 + 第三章 57 条，第五章药物 + 第六章泵入 147 条）。
- 账号、云同步、推送、多语言。
- AI 语义检索。

## 已知限制

- 内容为 **2022 年**原书整理，部分指南和药物适应证可能已更新；剂量务必按本院规范和药品说明书核对。
- OCR 文本层存在识别噪声，虽然关键剂量已人工校对，仍可能有漏网之鱼；发现错误请以原书和药品说明书为准并提 issue。
- 第五章收录 130 个可核实药物（跨科室去重；中成药、极少数 OCR 无法辨认的条目未收）；第四章“主治医师经验谈”尚未纳入。
- 搜索是关键词/同义词/拼音，不是语义模型；非常口语或跨概念的表达可能搜不到。
- 无后端，因此没有账号、云收藏、多人协作。

## Roadmap

- [x] 第二章 43 节全部覆盖（含抑酸、保肝、钙磷、营养、免疫、外涂、营养神经、解痉等）。
- [x] 第三章核心流程覆盖（ACLS、ARDS、液体治疗、输液反应、HHS、临终）。
- [x] 第五章 130 个药物 + 第六章 17 个静脉泵做成独立药物速查。
- [ ] 第五章全量药物表（肾内/内分泌/血液/神经/感染/ICU 等）继续扩充。
- [ ] 第四章“主治医师夜班经验详谈”整理为经验卡片。
- [ ] 原书流程图（休克、高钾、低钾、DKA）转成可交互步骤图。
- [ ] 搜索增强：拼音全拼/首字母、纠错、最近搜索、搜索历史。
- [ ] 收藏分组、床旁“常用组合”、分享条目图片。
- [ ] PWA / 离线缓存 / 三端安装包与上架。
- [ ] 可选 AI 语义检索（需要后端与医疗合规评估，且必须保留来源与免责声明）。

## 版权与免责声明

- 原书《住院医师夜班宝典》（郭庆 主编，2022）的文字、药物剂量、流程图版权归原作者及出版方所有。
- 本仓库是对原书内容的结构化整理，**仅用于个人学习与临床参考**；公开分发、商业使用或上架应用商店前，请先取得版权方授权。
- 本应用**不构成诊疗建议**，不能替代本院诊疗规范、药品说明书、临床指南和上级医师判断。药物剂量、适应证、禁忌证与操作流程请结合患者具体情况和本院条件核对。
- 代码部分可自由修改用于你的项目，但请保留内容来源、免责声明和本段版权说明。
