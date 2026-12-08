<template>
  <view class="ng-page" :class="themeClass">
    <view class="shell">
      <view class="page-head">
        <text class="eyebrow">SAVED FOR THE SHIFT</text>
        <view class="page-head__row">
          <text class="page-title">收藏</text>
          <text class="page-head__count mono-num">{{ favoriteTopics.length }}</text>
        </view>
        <text class="page-sub">把夜班最常用的几条放在手边。</text>
      </view>

      <view v-if="favoriteTopics.length" class="fav-list">
        <view v-for="topic in favoriteTopics" :key="topic.id" class="fav card press" @click="openTopic(topic.id)">
          <view class="fav__main">
            <view class="fav__meta">
              <view class="fav__dot" :style="{ backgroundColor: categoryColor(topic.category) }" />
              <text>{{ categoryLabel(topic.category) }}</text>
              <text class="fav__pages">p.{{ topic.source.pages }}</text>
            </view>
            <text class="fav__title">{{ topic.title }}</text>
            <text class="fav__sub">{{ topic.subtitle }}</text>
          </view>
          <view class="fav__remove" @click.stop="remove(topic.id)">×</view>
        </view>
      </view>

      <view v-else class="empty">
        <image class="empty__icon" src="/static/logo-256.png" mode="aspectFit" />
        <text class="empty__title">还没有收藏</text>
        <text class="empty__text">在条目详情页点「收藏」，夜班时就不用重新搜。</text>
        <view class="btn btn--primary empty__btn" @click="goSearch">去搜一条</view>
      </view>

      <view class="fav-tip">
        <text class="fav-tip__title">小提示</text>
        <text class="fav-tip__text">收藏保存在本机，不上传服务器；卸载应用会清除。</text>
      </view>

      <view class="tabbar-spacer" />
    </view>
    <TabBar active="favorites" />
  </view>
</template>

<script setup lang="ts">
import { computed } from "vue";
import TabBar from "@/components/TabBar.vue";
import { CATEGORY_MAP } from "@/data/categories";
import { getTopic } from "@/data";
import { usePrefs } from "@/composables/prefs";
import { useLibrary } from "@/composables/library";

const { themeClass } = usePrefs();
const { favorites, removeFavorite } = useLibrary();

const favoriteTopics = computed(() =>
  favorites.value
    .map((id) => getTopic(id))
    .filter((topic): topic is NonNullable<typeof topic> => Boolean(topic)),
);

function categoryLabel(id: string) {
  return CATEGORY_MAP[id as keyof typeof CATEGORY_MAP]?.short ?? "";
}

function categoryColor(id: string) {
  return CATEGORY_MAP[id as keyof typeof CATEGORY_MAP]?.color ?? "var(--amber)";
}

function openTopic(id: string) {
  uni.navigateTo({ url: `/pages/topic/detail?id=${encodeURIComponent(id)}` });
}

function remove(id: string) {
  removeFavorite(id);
  uni.showToast({ title: "已移出收藏", icon: "none", duration: 1000 });
}

function goSearch() {
  uni.navigateTo({ url: "/pages/search/search" });
}
</script>

<style scoped>
.page-head {
  padding: calc(var(--status-bar-height) + 30px) 20px 20px;
}

.page-head__row {
  display: flex;
  align-items: baseline;
  gap: 10px;
  margin-top: 8px;
}

.page-title {
  font-family: "Noto Serif SC", "Songti SC", STSong, serif;
  font-size: 34px;
  font-weight: 600;
  line-height: 1.25;
  color: var(--text);
}

.page-head__count {
  font-size: 14px;
  font-weight: 300;
  color: var(--text-3);
}

.page-sub {
  display: block;
  margin-top: 7px;
  font-size: 12px;
  color: var(--text-2);
}

.fav-list {
  display: flex;
  flex-direction: column;
  gap: 9px;
  padding: 0 20px;
}

.fav {
  display: flex;
  align-items: stretch;
  padding: 14px 16px;
}

.fav__main {
  flex: 1;
  min-width: 0;
}

.fav__meta {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 9.5px;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: var(--text-3);
}

.fav__dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
}

.fav__pages {
  margin-left: auto;
  font-weight: 400;
  color: var(--text-3);
}

.fav__title {
  display: block;
  margin-top: 6px;
  font-size: 17px;
  font-weight: 650;
  color: var(--text);
}

.fav__sub {
  display: block;
  margin-top: 2px;
  font-size: 11px;
  color: var(--text-2);
}

.fav__remove {
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  width: 34px;
  margin-left: 8px;
  color: var(--text-3);
  font-size: 20px;
}

.fav__remove:active {
  color: var(--danger);
}

.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 50px 30px;
  text-align: center;
}

.empty__icon {
  width: 58px;
  height: 58px;
  margin-bottom: 16px;
  border-radius: 16px;
  opacity: 0.9;
}

.empty__title {
  font-size: 17px;
  font-weight: 600;
  color: var(--text);
}

.empty__text {
  max-width: 230px;
  margin-top: 7px;
  font-size: 12px;
  line-height: 1.7;
  color: var(--text-3);
}

.empty__btn {
  width: 170px;
  margin-top: 22px;
}

.fav-tip {
  margin: 34px 20px 0;
  padding: 14px 15px;
  border: 1px dashed var(--line-strong);
  border-radius: 14px;
}

.fav-tip__title {
  display: block;
  margin-bottom: 4px;
  font-size: 10px;
  font-weight: 600;
  color: var(--text-2);
}

.fav-tip__text {
  display: block;
  font-size: 10.5px;
  line-height: 1.7;
  color: var(--text-3);
}

.tabbar-spacer {
  height: calc(86px + env(safe-area-inset-bottom));
}
</style>
