<template>
  <view class="ng-page" :class="[themeClass, `fs-${fontSize}`]">
    <view class="shell detail-shell">
      <view class="detail-top">
        <view class="back press" @click="goBack">‹</view>
        <view class="top-actions">
          <view class="icon-btn press" @click="cycleFont">Aa</view>
          <view class="icon-btn press" :class="{ 'icon-btn--on': isFav }" @click="handleFavorite">
            <image class="fav-icon" :src="isFav ? '/static/tab/bookmark-on.png' : '/static/tab/bookmark.png'" mode="aspectFit" />
          </view>
        </view>
      </view>

      <template v-if="topic">
        <view class="detail-body">
          <view class="detail-hero">
            <view class="detail-hero__meta">
              <view class="detail-hero__cat">
                <view class="detail-hero__dot" :style="{ backgroundColor: category.color }" />
                <text>{{ category.label }}</text>
              </view>
              <text class="detail-hero__chapter">{{ topic.source.chapter }}</text>
            </view>
            <text class="detail-title">{{ topic.title }}</text>
            <text class="detail-sub">{{ topic.subtitle }}</text>
            <view class="tag-row">
              <text v-for="tag in topic.tags" :key="tag" class="tag"># {{ tag }}</text>
            </view>
          </view>

          <view class="tldr">
            <text class="tldr__label">床旁一句话</text>
            <text class="tldr__text">{{ topic.tldr }}</text>
          </view>

          <view v-if="topic.redFlags?.length" class="red-zone">
            <view class="red-zone__head">
              <view class="red-zone__icon">!</view>
              <text class="red-zone__title">先排除这些</text>
            </view>
            <view v-for="(flag, index) in topic.redFlags" :key="index" class="red-zone__item">
              <view class="red-zone__bullet" />
              <text class="red-zone__text">{{ flag }}</text>
            </view>
          </view>

          <scroll-view class="anchor" scroll-x :show-scrollbar="false">
            <view class="anchor__inner">
              <view
                v-for="(section, index) in topic.sections"
                :key="section.id"
                class="anchor__item"
                @click="jumpTo(section.id)"
              >
                <text class="anchor__num mono-num">{{ String(index + 1).padStart(2, "0") }}</text>
                <text>{{ section.title }}</text>
              </view>
            </view>
          </scroll-view>

          <view v-for="(section, index) in topic.sections" :id="`sec-${section.id}`" :key="section.id" class="detail-section">
            <view class="section-heading">
              <text class="section-heading__num mono-num">{{ String(index + 1).padStart(2, "0") }}</text>
              <text class="section-heading__name">{{ section.title }}</text>
              <view class="section-heading__line" />
            </view>
            <BlockRenderer v-for="(block, blockIndex) in section.blocks" :key="blockIndex" :block="block" />
          </view>

          <view class="source-card">
            <view class="source-card__top">
              <text class="source-card__label">SOURCE</text>
              <text class="source-card__pages">p.{{ topic.source.pages }}</text>
            </view>
            <text class="source-card__book">《住院医师夜班宝典》· 郭庆 主编（2022）</text>
            <text class="source-card__chapter">{{ topic.source.chapter }}</text>
            <text class="source-card__note">
              原书内容经 OCR 整理，可能存在识别误差；剂量、适应证与操作请以本院规范、药品说明书及上级医师意见为准。
            </text>
          </view>

          <view v-if="relatedTopics.length" class="related">
            <text class="related__title">相关条目</text>
            <view class="related__row">
              <view v-for="item in relatedTopics" :key="item.id" class="chip" @click="openRelated(item.id)">
                {{ item.title }} →
              </view>
            </view>
          </view>

          <view class="bottom-space" />
        </view>

        <view class="actionbar">
          <view class="actionbar__inner">
            <view class="btn btn--ghost actionbar__copy" @click="copyOrders">{{ hasOrders ? "复制医嘱" : "复制要点" }}</view>
            <view class="btn btn--primary actionbar__fav" @click="handleFavorite">
              {{ isFav ? "已收藏 · 点击取消" : "收藏这条" }}
            </view>
          </view>
        </view>
      </template>

      <view v-else class="notfound">
        <text class="notfound__mark">?</text>
        <text class="notfound__title">条目不存在</text>
        <text class="notfound__text">这条内容可能已移动，回到首页重新搜索。</text>
        <view class="btn btn--primary notfound__btn" @click="goHome">回到首页</view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, getCurrentInstance, ref } from "vue";
import { onLoad } from "@dcloudio/uni-app";
import BlockRenderer from "@/components/BlockRenderer.vue";
import { CATEGORY_MAP } from "@/data/categories";
import { getTopic } from "@/data";
import { usePrefs } from "@/composables/prefs";
import { useLibrary } from "@/composables/library";
import type { Topic } from "@/types";

const { themeClass, fontSize, bumpFontSize } = usePrefs();
const { isFavorite, toggleFavorite, addRecent } = useLibrary();

const id = ref("");
const topic = computed<Topic | undefined>(() => getTopic(id.value));
const category = computed(() =>
  topic.value ? CATEGORY_MAP[topic.value.category] : CATEGORY_MAP.general,
);
const isFav = computed(() => (topic.value ? isFavorite(topic.value.id) : false));
const hasOrders = computed(
  () => topic.value?.sections.some((section) => section.blocks.some((block) => block.type === "orders")) ?? false,
);
const relatedTopics = computed(() =>
  (topic.value?.related ?? [])
    .map((relatedId) => getTopic(relatedId))
    .filter((item): item is Topic => Boolean(item))
    .slice(0, 4),
);

onLoad((options) => {
  if (options?.id) {
    try {
      id.value = decodeURIComponent(options.id);
    } catch {
      id.value = options.id;
    }
    const current = getTopic(id.value);
    if (current) addRecent(current.id);
  }
});

function goBack() {
  const pages = getCurrentPages();
  if (pages.length > 1) uni.navigateBack();
  else uni.reLaunch({ url: "/pages/index/index" });
}

function goHome() {
  uni.reLaunch({ url: "/pages/index/index" });
}

function handleFavorite() {
  if (!topic.value) return;
  const next = toggleFavorite(topic.value.id);
  uni.showToast({ title: next ? "已加入收藏" : "已取消收藏", icon: "none", duration: 1200 });
}

function cycleFont() {
  const next = bumpFontSize();
  const label = next === "large" ? "大字" : next === "small" ? "小字" : "标准";
  uni.showToast({ title: `字号：${label}`, icon: "none", duration: 900 });
}

function jumpTo(sectionId: string) {
  const instance = getCurrentInstance();
  const query = uni.createSelectorQuery();
  if (instance?.proxy) query.in(instance.proxy as any);
  query.select(`#sec-${sectionId}`).boundingClientRect();
  (query.selectViewport() as any).scrollOffset();
  query.exec((res: any[]) => {
    const rect = res?.[0];
    const viewport = res?.[1];
    if (!rect || !viewport) {
      uni.pageScrollTo({ selector: `#sec-${sectionId}`, duration: 240 });
      return;
    }
    uni.pageScrollTo({
      scrollTop: Math.max(0, rect.top + viewport.scrollTop - 64),
      duration: 240,
    });
  });
}

function buildOrderText(): string {
  if (!topic.value) return "";
  const lines: string[] = [`【夜班速查】${topic.value.title}`, topic.value.tldr, ""];
  for (const section of topic.value.sections) {
    for (const block of section.blocks) {
      if (block.type === "orders") {
        for (const group of block.groups) {
          lines.push(`[${group.title}]`);
          if (group.note) lines.push(`注：${group.note}`);
          for (const item of group.items) {
            lines.push(`${item.alt ? "或 " : "· "}${item.name}${item.detail ? ` — ${item.detail}` : ""}`);
          }
          lines.push("");
        }
      } else if (!hasOrders.value) {
        const plain: string[] = [];
        if (block.type === "p") plain.push(block.text);
        else if (block.type === "list") plain.push(...block.items);
        else if (block.type === "steps") plain.push(...block.items.map((step) => `${step.title}：${step.text}`));
        else if (block.type === "alert") plain.push(block.text);
        else if (block.type === "kv") plain.push(...block.rows.map((row) => `${row.k}: ${row.v}`));
        if (plain.length) {
          lines.push(`[${section.title}]`, ...plain.map((text) => `· ${text}`), "");
        }
      }
    }
  }
  lines.push(`来源：《住院医师夜班宝典》第 ${topic.value.source.pages} 页`);
  lines.push("仅供医疗专业人员参考，请结合本院规范与上级医师意见。");
  return lines.join("\n");
}

function copyOrders() {
  const text = buildOrderText();
  uni.setClipboardData({
    data: text,
    success: () =>
      uni.showToast({ title: hasOrders.value ? "医嘱已复制" : "要点已复制", icon: "none", duration: 1200 }),
    fail: () => uni.showToast({ title: "复制失败，请重试", icon: "none", duration: 1200 }),
  });
}

function openRelated(relatedId: string) {
  uni.navigateTo({ url: `/pages/topic/detail?id=${encodeURIComponent(relatedId)}` });
}
</script>

<style scoped>
.detail-shell {
  padding-bottom: 0;
}

.detail-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: calc(var(--status-bar-height) + 12px) 18px 6px;
}

.back {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  padding-bottom: 3px;
  border: 1px solid var(--line);
  border-radius: 50%;
  color: var(--text-2);
  font-size: 24px;
  line-height: 1;
}

.top-actions {
  display: flex;
  gap: 8px;
}

.icon-btn {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.02em;
}

.icon-btn--on {
  border-color: rgba(242, 200, 121, 0.38);
  background: var(--amber-weak);
}

.fav-icon {
  width: 18px;
  height: 18px;
}

.detail-body {
  font-size: 15px;
}

.fs-small .detail-body {
  font-size: 14px;
}

.fs-large .detail-body {
  font-size: 17px;
}

.detail-hero {
  padding: 18px 20px 0;
}

.detail-hero__meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.detail-hero__cat {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.1em;
  color: var(--text-2);
}

.detail-hero__dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
}

.detail-hero__chapter {
  overflow: hidden;
  font-size: 9px;
  color: var(--text-3);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.detail-title {
  display: block;
  margin-top: 16px;
  font-family: "Noto Serif SC", "Songti SC", STSong, serif;
  font-size: 2.15em;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: 0.01em;
  color: var(--text);
}

.detail-sub {
  display: block;
  margin-top: 6px;
  font-size: 0.86em;
  color: var(--amber);
}

.tag-row {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin-top: 14px;
}

.tag {
  font-size: 9.5px;
  letter-spacing: 0.02em;
  color: var(--text-3);
}

.tldr {
  margin: 22px 20px 0;
  padding: 15px 16px;
  border: 1px solid rgba(242, 200, 121, 0.18);
  border-left: 3px solid var(--amber);
  border-radius: 4px 14px 14px 4px;
  background: linear-gradient(90deg, rgba(242, 200, 121, 0.08), rgba(242, 200, 121, 0.02));
}

.tldr__label {
  display: block;
  margin-bottom: 5px;
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.16em;
  color: var(--amber);
}

.tldr__text {
  display: block;
  font-size: 0.92em;
  line-height: 1.8;
  color: var(--text);
}

.red-zone {
  margin: 14px 20px 0;
  padding: 14px 15px;
  border: 1px solid rgba(255, 122, 122, 0.2);
  border-radius: 14px;
  background: var(--danger-weak);
}

.red-zone__head {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 9px;
}

.red-zone__icon {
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

.red-zone__title {
  font-size: 11px;
  font-weight: 650;
  letter-spacing: 0.06em;
  color: var(--danger);
}

.red-zone__item {
  display: flex;
  gap: 8px;
  margin-top: 6px;
}

.red-zone__bullet {
  flex: 0 0 auto;
  width: 3px;
  height: 3px;
  margin-top: 0.72em;
  border-radius: 50%;
  background: var(--danger);
}

.red-zone__text {
  flex: 1;
  font-size: 0.82em;
  line-height: 1.7;
  color: var(--text-2);
}

.anchor {
  position: sticky;
  top: 0;
  z-index: 20;
  margin-top: 24px;
  padding: 10px 0;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
  background: var(--bg);
  white-space: nowrap;
}

.anchor__inner {
  display: inline-flex;
  gap: 8px;
  padding: 0 20px;
}

.anchor__item {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 5px;
  height: 30px;
  white-space: nowrap;
  padding: 0 11px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--surface);
  color: var(--text-2);
  font-size: 10.5px;
}

.anchor__item:active {
  border-color: rgba(242, 200, 121, 0.35);
  color: var(--amber);
}

.anchor__num {
  font-size: 8px;
  color: var(--amber);
}

.detail-section {
  padding: 26px 20px 0;
}

.section-heading {
  display: flex;
  align-items: center;
  gap: 9px;
  margin-bottom: 14px;
}

.section-heading__num {
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: var(--amber);
}

.section-heading__name {
  font-size: 1.12em;
  font-weight: 650;
  letter-spacing: 0.01em;
  color: var(--text);
}

.section-heading__line {
  flex: 1;
  height: 1px;
  background: var(--line);
}

.source-card {
  margin: 34px 20px 0;
  padding: 16px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--surface);
}

.source-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.source-card__label {
  font-size: 8.5px;
  font-weight: 600;
  letter-spacing: 0.2em;
  color: var(--amber);
}

.source-card__pages {
  font-size: 10px;
  color: var(--text-3);
}

.source-card__book {
  display: block;
  margin-top: 9px;
  font-size: 0.82em;
  font-weight: 600;
  color: var(--text);
}

.source-card__chapter {
  display: block;
  margin-top: 2px;
  font-size: 0.74em;
  color: var(--text-3);
}

.source-card__note {
  display: block;
  margin-top: 9px;
  padding-top: 9px;
  border-top: 1px solid var(--line);
  font-size: 0.7em;
  line-height: 1.7;
  color: var(--text-3);
}

.related {
  padding: 28px 20px 0;
}

.related__title {
  display: block;
  margin-bottom: 10px;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.14em;
  color: var(--text-3);
}

.related__row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.bottom-space {
  height: calc(100px + env(safe-area-inset-bottom));
}

.actionbar {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 40;
  display: flex;
  justify-content: center;
  padding: 6px 16px env(safe-area-inset-bottom);
  border-top: 1px solid var(--line);
  background: var(--bg);
  box-shadow: 0 -14px 34px rgba(0, 0, 0, 0.28);
}

.ng-page.theme-light .actionbar {
  background: var(--bg);
  box-shadow: 0 -14px 34px rgba(74, 58, 32, 0.1);
}

.actionbar__inner {
  display: flex;
  gap: 9px;
  width: 100%;
  max-width: 528px;
  padding: 10px 0 12px;
}

.actionbar__copy {
  flex: 0 0 36%;
}

.actionbar__fav {
  flex: 1;
}

.notfound {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 120px 30px;
  text-align: center;
}

.notfound__mark {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  margin-bottom: 16px;
  border: 1px solid var(--line);
  border-radius: 50%;
  color: var(--text-3);
  font-size: 22px;
}

.notfound__title {
  font-size: 17px;
  font-weight: 600;
  color: var(--text);
}

.notfound__text {
  margin-top: 6px;
  font-size: 12px;
  color: var(--text-3);
}

.notfound__btn {
  margin-top: 20px;
  width: 160px;
}
</style>
