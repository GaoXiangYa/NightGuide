<template>
  <view class="ng-page" :class="themeClass">
    <view class="shell">
      <view class="page-head">
        <text class="eyebrow">ABOUT NIGHTGUIDE</text>
        <text class="page-title">关于</text>
        <text class="page-sub">为夜班准备的一本口袋书。</text>
      </view>

      <view class="brand-card card">
        <image class="brand-card__logo" src="/static/logo-256.png" mode="aspectFit" />
        <view class="brand-card__main">
          <text class="brand-card__name">夜班速查</text>
          <text class="brand-card__en">NIGHTGUIDE · 0.1.0</text>
        </view>
        <view class="brand-card__badge">离线</view>
      </view>

      <view class="stats">
        <view class="stat">
          <text class="stat__num mono-num">{{ topicCount }}</text>
          <text class="stat__label">速查条目</text>
        </view>
        <view class="stat">
          <text class="stat__num mono-num">{{ categoryCount }}</text>
          <text class="stat__label">临床系统</text>
        </view>
        <view class="stat">
          <text class="stat__num mono-num">{{ drugCount }}</text>
          <text class="stat__label">药物/泵入</text>
        </view>
        <view class="stat">
          <text class="stat__num mono-num">3</text>
          <text class="stat__label">目标平台</text>
        </view>
      </view>

      <view class="block">
        <text class="block__title">这是什么</text>
        <text class="block__text">
          一个面向医学生、规培生和值班医生的离线速查工具。按「症状 → 鉴别 →
          医嘱」组织，支持口语化搜索，例如「发烧怎么办」「拉肚子」「血钾高」；
          也可以直接搜药名/商品名，例如「胺碘酮」「速尿」「可达龙」。
        </text>
        <text class="block__text">
          内容整理自郭庆主编《住院医师夜班宝典》（2022）：第二、三章的症状与流程做成速查条目，
          第五章各科药物与第六章静脉泵做成独立药物速查。
        </text>
      </view>

      <view class="block">
        <text class="block__title">适合谁</text>
        <view class="chip-row">
          <view class="chip">医学生</view>
          <view class="chip">规培生</view>
          <view class="chip">住院医师</view>
          <view class="chip">夜班一线</view>
        </view>
      </view>

      <view class="block">
        <text class="block__title">外观</text>
        <view class="setting-row">
          <view class="setting-row__label">
            <text class="setting-row__name">主题</text>
            <text class="setting-row__hint">夜班默认深色，减少屏幕眩光</text>
          </view>
          <view class="seg">
            <view class="seg__item" :class="{ 'seg__item--on': theme === 'dark' }" @click="setTheme('dark')">深色</view>
            <view class="seg__item" :class="{ 'seg__item--on': theme === 'light' }" @click="setTheme('light')">浅色</view>
          </view>
        </view>
        <view class="setting-row">
          <view class="setting-row__label">
            <text class="setting-row__name">正文字号</text>
            <text class="setting-row__hint">详情页可随时用 Aa 调整</text>
          </view>
          <view class="seg">
            <view class="seg__item" :class="{ 'seg__item--on': fontSize === 'small' }" @click="setFontSize('small')">小</view>
            <view class="seg__item" :class="{ 'seg__item--on': fontSize === 'normal' }" @click="setFontSize('normal')">标准</view>
            <view class="seg__item" :class="{ 'seg__item--on': fontSize === 'large' }" @click="setFontSize('large')">大</view>
          </view>
        </view>
      </view>

      <view class="block">
        <text class="block__title">三端发布</text>
        <view class="platform-row">
          <view class="platform">
            <text class="platform__name">iOS</text>
            <text class="platform__desc">App Store / 内部分发</text>
          </view>
          <view class="platform">
            <text class="platform__name">Android</text>
            <text class="platform__desc">APK / 应用市场</text>
          </view>
          <view class="platform">
            <text class="platform__name">HarmonyOS</text>
            <text class="platform__desc">HarmonyOS NEXT</text>
          </view>
        </view>
        <text class="block__text block__text--small">
          基于 uni-app（Vue 3 + TypeScript）一套代码；H5 可直接预览，原生端用 HBuilderX 打包。首版无需网络，数据随包内置。
        </text>
      </view>

      <view class="block">
        <text class="block__title">内容与版权</text>
        <text class="block__text block__text--small">
          内容依据《住院医师夜班宝典》（郭庆 主编，2022）整理，仅用于个人学习与临床参考。原书文字、药物剂量和流程的著作权归原作者及出版方所有；如需公开分发或商业使用，请先取得授权。
        </text>
      </view>

      <view class="disclaimer">
        <view class="disclaimer__head">
          <view class="disclaimer__icon">!</view>
          <text class="disclaimer__title">医学免责声明</text>
        </view>
        <text class="disclaimer__text">
          本应用仅供医疗专业人员参考，不构成诊疗建议，不能替代本院诊疗规范、药品说明书、临床指南和上级医师判断。药物剂量、适应证、禁忌证与操作流程请务必结合患者具体情况和本院条件核对。原书 2022 年编写，部分观点可能已更新。
        </text>
      </view>

      <view class="block">
        <text class="block__title">隐私</text>
        <text class="block__text block__text--small">
          无账号、无网络请求、无数据上传。收藏、最近查看和外观设置只保存在本机；卸载应用后清除。
        </text>
      </view>

      <view class="footer">
        <text class="footer__line">NightGuide 0.1.0 · Built for the night shift</text>
        <text class="footer__line">内容整理自《住院医师夜班宝典》· 2022</text>
      </view>

      <view class="tabbar-spacer" />
    </view>
    <TabBar active="about" />
  </view>
</template>

<script setup lang="ts">
import TabBar from "@/components/TabBar.vue";
import { TOPIC_COUNT, CATEGORY_COUNT } from "@/data";
import { DRUG_COUNT } from "@/data/drugs";
import { usePrefs } from "@/composables/prefs";

const { themeClass, theme, toggleTheme, fontSize, setFontSize } = usePrefs();

const topicCount = TOPIC_COUNT;
const categoryCount = CATEGORY_COUNT;
const drugCount = DRUG_COUNT;

function setTheme(mode: "dark" | "light") {
  if (theme.value !== mode) toggleTheme();
}
</script>

<style scoped>
.page-head {
  padding: calc(var(--status-bar-height) + 30px) 20px 20px;
}

.page-title {
  display: block;
  margin-top: 8px;
  font-family: "Noto Serif SC", "Songti SC", STSong, serif;
  font-size: 34px;
  font-weight: 600;
  line-height: 1.25;
  color: var(--text);
}

.page-sub {
  display: block;
  margin-top: 7px;
  font-size: 12px;
  color: var(--text-2);
}

.brand-card {
  display: flex;
  align-items: center;
  gap: 13px;
  margin: 0 20px;
  padding: 16px;
}

.brand-card__logo {
  width: 52px;
  height: 52px;
  border-radius: 14px;
}

.brand-card__main {
  display: flex;
  flex: 1;
  flex-direction: column;
}

.brand-card__name {
  font-size: 18px;
  font-weight: 650;
  color: var(--text);
}

.brand-card__en {
  margin-top: 2px;
  font-size: 8.5px;
  letter-spacing: 0.14em;
  color: var(--text-3);
}

.brand-card__badge {
  padding: 4px 9px;
  border: 1px solid rgba(110, 231, 216, 0.28);
  border-radius: 999px;
  background: var(--teal-weak);
  color: var(--teal);
  font-size: 9px;
  letter-spacing: 0.08em;
}

.stats {
  display: flex;
  margin: 16px 20px 0;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 16px;
  background: var(--surface);
}

.stat {
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 13px 6px;
  border-right: 1px solid var(--line);
}

.stat:last-child {
  border-right: none;
}

.stat__num {
  font-size: 22px;
  font-weight: 300;
  line-height: 1.2;
  color: var(--text);
}

.stat__label {
  font-size: 9px;
  letter-spacing: 0.06em;
  color: var(--text-3);
}

.block {
  padding: 28px 20px 0;
}

.block__title {
  display: block;
  margin-bottom: 8px;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.14em;
  color: var(--amber);
}

.block__text {
  display: block;
  margin-bottom: 9px;
  font-size: 12.5px;
  line-height: 1.85;
  color: var(--text-2);
  text-align: justify;
}

.block__text--small {
  font-size: 11px;
  line-height: 1.8;
  color: var(--text-3);
}

.chip-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 10px;
}

.setting-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 13px 0;
  border-bottom: 1px solid var(--line);
}

.setting-row:last-child {
  border-bottom: none;
}

.setting-row__label {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.setting-row__name {
  font-size: 13px;
  color: var(--text);
}

.setting-row__hint {
  font-size: 9.5px;
  color: var(--text-3);
}

.seg {
  display: flex;
  flex: 0 0 auto;
  padding: 2px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--surface);
}

.seg__item {
  padding: 5px 11px;
  border-radius: 8px;
  color: var(--text-3);
  font-size: 10.5px;
}

.seg__item--on {
  background: var(--amber-weak);
  color: var(--amber);
  font-weight: 600;
}

.platform-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  margin-bottom: 12px;
}

.platform {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 11px 10px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--surface);
}

.platform__name {
  font-size: 11px;
  font-weight: 600;
  color: var(--text);
}

.platform__desc {
  font-size: 8px;
  color: var(--text-3);
}

.disclaimer {
  margin: 30px 20px 0;
  padding: 15px;
  border: 1px solid rgba(255, 122, 122, 0.2);
  border-radius: 15px;
  background: var(--danger-weak);
}

.disclaimer__head {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 7px;
}

.disclaimer__icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: rgba(255, 122, 122, 0.18);
  color: var(--danger);
  font-size: 10px;
  font-weight: 700;
}

.disclaimer__title {
  font-size: 11px;
  font-weight: 650;
  color: var(--danger);
}

.disclaimer__text {
  display: block;
  font-size: 10.5px;
  line-height: 1.85;
  color: var(--text-2);
  text-align: justify;
}

.footer {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 38px 20px 0;
}

.footer__line {
  font-size: 9px;
  letter-spacing: 0.04em;
  color: var(--text-3);
}

.tabbar-spacer {
  height: calc(86px + env(safe-area-inset-bottom));
}
</style>
