<template>
  <view class="ng-page" :class="themeClass">
    <view class="shell">
      <view class="hero">
        <view class="hero-glow" />
        <view class="hero-top">
          <view class="brand">
            <image class="brand__logo" src="/static/logo-256.png" mode="aspectFit" />
            <view class="brand__text">
              <text class="brand__name">夜班速查</text>
              <text class="brand__en">NIGHTGUIDE</text>
            </view>
          </view>
          <view class="clock">
            <text class="clock__time mono-num">{{ timeText }}</text>
            <text class="clock__date">{{ dateText }} · {{ shiftLabel }}</text>
          </view>
        </view>

        <view class="hero-copy">
          <text class="eyebrow">NIGHT SHIFT · BEDSIDE</text>
          <text class="display hero-title">夜班遇到问题，</text>
          <text class="display hero-title">先搜一下。</text>
          <text class="hero-sub">症状 · 鉴别 · 医嘱，一屏读完。</text>
        </view>

        <view class="search-trigger press" @click="goSearch()">
          <view class="search-glyph" />
          <text class="st-placeholder">搜索症状 / 药物，如「发烧怎么办」</text>
          <text class="st-hint">搜索</text>
        </view>

        <scroll-view class="chip-row" scroll-x :show-scrollbar="false">
          <view class="chip-row__inner">
            <view v-for="q in quickQueries" :key="q" class="chip" @click="goSearch(q)">{{ q }}</view>
          </view>
        </scroll-view>
      </view>

      <view class="section-head">
        <view class="section-head__left">
          <text class="section-kicker">01 / 高频</text>
          <text class="section-title">值班最常搜</text>
        </view>
        <text class="section-link" @click="goAll()">全部条目 →</text>
      </view>

      <scroll-view class="rail" scroll-x :show-scrollbar="false">
        <view class="rail__inner">
          <TopicCard
            v-for="topic in featured"
            :key="topic.id"
            :topic="topic"
            variant="feature"
            @open="openTopic"
          />
        </view>
      </scroll-view>

      <view class="section-head">
        <view class="section-head__left">
          <text class="section-kicker">02 / 系统</text>
          <text class="section-title">按系统查找</text>
        </view>
        <text class="section-count">{{ topicCount }} 个条目</text>
      </view>

      <view class="cat-grid">
        <view v-for="item in categoryCards" :key="item.id" class="cat card press" @click="openCategory(item.id)">
          <view class="cat__dot" :style="{ backgroundColor: item.color }" />
          <view class="cat__main">
            <text class="cat__label">{{ item.label }}</text>
            <text class="cat__desc">{{ item.desc }}</text>
          </view>
          <text class="cat__count mono-num">{{ item.count }}</text>
        </view>
      </view>

      <template v-if="recentTopics.length">
        <view class="section-head">
          <view class="section-head__left">
            <text class="section-kicker">03 / 继续</text>
            <text class="section-title">最近查看</text>
          </view>
          <text class="section-link" @click="clearRecents">清空</text>
        </view>
        <view class="recent-list">
          <TopicCard v-for="topic in recentTopics" :key="topic.id" :topic="topic" variant="row" @open="openTopic" />
        </view>
      </template>

      <view class="home-footer">
        <view class="hairline" />
        <text class="home-footer__line">内容整理自《住院医师夜班宝典》（郭庆 主编，2022）</text>
        <text class="home-footer__line home-footer__strong">仅供医疗专业人员临床参考，不替代诊疗规范与上级医师判断。</text>
        <text class="home-footer__ver">NightGuide 0.1.0 · 离线可用</text>
      </view>

      <view class="tabbar-spacer" />
    </view>

    <TabBar active="home" />
  </view>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from "vue";
import TabBar from "@/components/TabBar.vue";
import TopicCard from "@/components/TopicCard.vue";
import { CATEGORIES } from "@/data/categories";
import { FEATURED_IDS, TOPICS, TOPIC_COUNT, getTopic } from "@/data";
import { usePrefs } from "@/composables/prefs";
import { useLibrary } from "@/composables/library";

const { themeClass } = usePrefs();
const { recents, clearRecents, addRecent } = useLibrary();

const now = ref(new Date());
let timer: ReturnType<typeof setInterval> | undefined;

onMounted(() => {
  timer = setInterval(() => {
    now.value = new Date();
  }, 30_000);
});

onUnmounted(() => {
  if (timer) clearInterval(timer);
});

const pad = (value: number) => String(value).padStart(2, "0");
const timeText = computed(() => `${pad(now.value.getHours())}:${pad(now.value.getMinutes())}`);
const dateText = computed(() => {
  const month = now.value.getMonth() + 1;
  const day = now.value.getDate();
  const week = ["日", "一", "二", "三", "四", "五", "六"][now.value.getDay()];
  return `${month} 月 ${day} 日 · 周${week}`;
});
const shiftLabel = computed(() => {
  const hour = now.value.getHours();
  if (hour >= 18 || hour < 6) return "夜班";
  if (hour < 12) return "白班";
  return "值班";
});

const quickQueries = ["发烧怎么办", "血压高", "低钾", "胸痛", "喘不上气"];

const featured = computed(() =>
  FEATURED_IDS.map((id) => getTopic(id)).filter((topic): topic is NonNullable<typeof topic> => Boolean(topic)),
);

const topicCount = TOPIC_COUNT;

const categoryCards = computed(() => {
  const cards = CATEGORIES.map((category) => ({
    ...category,
    count: TOPICS.filter((topic) => topic.category === category.id).length,
  })).filter((category) => category.count > 0);
  return cards;
});

const recentTopics = computed(() =>
  recents.value
    .map((id) => getTopic(id))
    .filter((topic): topic is NonNullable<typeof topic> => Boolean(topic))
    .slice(0, 3),
);

function goSearch(query?: string) {
  const suffix = query ? `?q=${encodeURIComponent(query)}` : "";
  uni.navigateTo({ url: `/pages/search/search${suffix}` });
}

function goAll() {
  uni.navigateTo({ url: "/pages/search/search?all=1" });
}

function openCategory(category: string) {
  uni.navigateTo({ url: `/pages/search/search?category=${category}` });
}

function openTopic(id: string) {
  addRecent(id);
  uni.navigateTo({ url: `/pages/topic/detail?id=${encodeURIComponent(id)}` });
}
</script>

<style scoped>
.hero {
  position: relative;
  padding: calc(var(--status-bar-height) + 20px) 20px 4px;
  overflow: hidden;
}

.hero-glow {
  position: absolute;
  top: -120px;
  right: -80px;
  width: 320px;
  height: 320px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(242, 200, 121, 0.16) 0%, rgba(242, 200, 121, 0) 68%);
  pointer-events: none;
}

.hero-top {
  position: relative;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
}

.brand {
  display: flex;
  align-items: center;
  gap: 9px;
}

.brand__logo {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.35);
}

.brand__text {
  display: flex;
  flex-direction: column;
}

.brand__name {
  font-size: 14px;
  font-weight: 650;
  letter-spacing: 0.02em;
  line-height: 1.25;
  color: var(--text);
}

.brand__en {
  font-size: 8px;
  letter-spacing: 0.22em;
  line-height: 1.4;
  color: var(--text-3);
}

.clock {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.clock__time {
  font-size: 20px;
  font-weight: 600;
  line-height: 1.15;
  color: var(--text);
}

.clock__date {
  margin-top: 2px;
  font-size: 9.5px;
  letter-spacing: 0.04em;
  color: var(--text-3);
}

.hero-copy {
  position: relative;
  margin-top: 42px;
}

.hero-title {
  font-size: 34px;
  line-height: 1.38;
  letter-spacing: 0.01em;
}

.hero-sub {
  display: block;
  margin-top: 10px;
  font-size: 12.5px;
  letter-spacing: 0.02em;
  color: var(--text-2);
}

.search-trigger {
  position: relative;
  display: flex;
  align-items: center;
  gap: 11px;
  height: 52px;
  margin-top: 26px;
  padding: 0 16px;
  border: 1px solid rgba(242, 200, 121, 0.24);
  border-radius: 16px;
  background: linear-gradient(180deg, rgba(28, 42, 62, 0.92), rgba(16, 26, 40, 0.96));
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.045);
}

.ng-page.theme-light .search-trigger {
  background: linear-gradient(180deg, #fffdf8, #f4eee2);
}

.st-placeholder {
  flex: 1;
  font-size: 14px;
  color: var(--text-3);
}

.st-hint {
  flex: 0 0 auto;
  padding: 5px 10px;
  border-radius: 8px;
  background: var(--amber-weak);
  color: var(--amber);
  font-size: 10px;
  letter-spacing: 0.06em;
}

.chip-row {
  margin: 14px -20px 0;
  padding: 0 20px;
  white-space: nowrap;
}

.chip-row__inner {
  display: inline-flex;
  gap: 8px;
  padding-right: 20px;
}

.section-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  padding: 38px 20px 14px;
}

.section-head__left {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.section-kicker {
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.18em;
  color: var(--amber);
}

.section-title {
  font-size: 20px;
  font-weight: 650;
  letter-spacing: 0.01em;
  color: var(--text);
}

.section-link,
.section-count {
  padding-bottom: 2px;
  font-size: 11px;
  color: var(--text-3);
}

.section-link:active {
  color: var(--amber);
}

.rail {
  width: 100%;
  white-space: nowrap;
}

.rail__inner {
  display: inline-flex;
  gap: 12px;
  padding: 0 20px 4px;
}

.cat-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
  padding: 0 20px;
}

.cat {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 70px;
  padding: 12px 13px;
  border-radius: 15px;
}

.cat__dot {
  flex: 0 0 auto;
  width: 6px;
  height: 6px;
  margin-top: 3px;
  border-radius: 50%;
  align-self: flex-start;
}

.cat__main {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.cat__label {
  font-size: 13px;
  font-weight: 600;
  color: var(--text);
}

.cat__desc {
  overflow: hidden;
  font-size: 9.5px;
  line-height: 1.4;
  color: var(--text-3);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.cat__count {
  flex: 0 0 auto;
  align-self: flex-start;
  font-size: 15px;
  font-weight: 300;
  color: var(--text-3);
}

.recent-list {
  display: flex;
  flex-direction: column;
  gap: 9px;
  padding: 0 20px;
}

.home-footer {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 44px 20px 0;
}

.home-footer__line {
  font-size: 10px;
  line-height: 1.7;
  color: var(--text-3);
}

.home-footer__strong {
  color: var(--text-2);
}

.home-footer__ver {
  margin-top: 8px;
  font-size: 9px;
  letter-spacing: 0.08em;
  color: var(--text-3);
}

.tabbar-spacer {
  height: calc(86px + env(safe-area-inset-bottom));
}
</style>
