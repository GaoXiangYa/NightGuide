<template>
  <view class="tabbar">
    <view class="tabbar__inner">
      <view
        v-for="item in items"
        :key="item.key"
        class="tab press"
        :class="{ 'tab--on': item.key === active }"
        @click="go(item.key)"
      >
        <image class="tab__icon" :src="item.key === active ? item.iconOn : item.icon" mode="aspectFit" />
        <text class="tab__label">{{ item.label }}</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
type TabKey = "home" | "drugs" | "favorites" | "about";

const props = defineProps<{ active: TabKey }>();

const items: { key: TabKey; label: string; icon: string; iconOn: string; url: string }[] = [
  { key: "home", label: "速查", icon: "/static/tab/search.png", iconOn: "/static/tab/search-on.png", url: "/pages/index/index" },
  { key: "drugs", label: "药物", icon: "/static/tab/drug.png", iconOn: "/static/tab/drug-on.png", url: "/pages/drugs/index" },
  {
    key: "favorites",
    label: "收藏",
    icon: "/static/tab/bookmark.png",
    iconOn: "/static/tab/bookmark-on.png",
    url: "/pages/favorites/favorites",
  },
  { key: "about", label: "关于", icon: "/static/tab/moon.png", iconOn: "/static/tab/moon-on.png", url: "/pages/about/about" },
];

function go(key: TabKey) {
  if (key === props.active) return;
  const target = items.find((item) => item.key === key);
  if (target) uni.reLaunch({ url: target.url });
}
</script>

<style scoped>
.tabbar {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 50;
  display: flex;
  justify-content: center;
  padding: 0 12px env(safe-area-inset-bottom);
  pointer-events: none;
}

.tabbar__inner {
  display: flex;
  align-items: center;
  width: 100%;
  max-width: 536px;
  height: 62px;
  padding: 0 6px;
  border: 1px solid var(--line);
  border-bottom: none;
  border-radius: 20px 20px 0 0;
  background: var(--bg-soft);
  box-shadow: 0 -12px 30px rgba(0, 0, 0, 0.24);
  pointer-events: auto;
}

.ng-page.theme-light .tabbar__inner {
  background: var(--bg-soft);
  box-shadow: 0 -12px 30px rgba(74, 58, 32, 0.1);
}

.tab {
  position: relative;
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  height: 100%;
}

.tab__icon {
  width: 21px;
  height: 21px;
}

.tab__label {
  font-size: 10px;
  line-height: 1;
  letter-spacing: 0.04em;
  color: var(--text-3);
}

.tab--on .tab__label {
  color: var(--amber);
  font-weight: 600;
}
</style>
