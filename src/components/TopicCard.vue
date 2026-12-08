<template>
  <view class="tc press" :class="[`tc--${variant}`]" @click="$emit('open', topic.id)">
    <view class="tc__top">
      <view class="tc__cat">
        <view class="tc__dot" :style="{ backgroundColor: category.color }" />
        <text>{{ category.short }}</text>
      </view>
      <text v-if="variant === 'row'" class="tc__pages mono-num">p.{{ topic.source.pages }}</text>
    </view>

    <text class="tc__title">{{ topic.title }}</text>
    <text v-if="variant === 'feature'" class="tc__sub">{{ topic.subtitle }}</text>
    <text v-if="variant === 'feature'" class="tc__tldr">{{ topic.tldr }}</text>

    <view v-if="variant === 'row'" class="tc__row-bottom">
      <text class="tc__tldr-row">{{ topic.tldr }}</text>
      <text class="tc__arrow">→</text>
    </view>

    <view v-if="variant === 'feature'" class="tc__feature-foot">
      <text class="tc__hint">床旁速查</text>
      <text class="tc__arrow">↗</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { Topic } from "@/types";
import { CATEGORY_MAP } from "@/data/categories";

const props = withDefaults(
  defineProps<{
    topic: Topic;
    variant?: "row" | "feature";
  }>(),
  { variant: "row" },
);

defineEmits<{ (e: "open", id: string): void }>();

const category = computed(() => CATEGORY_MAP[props.topic.category]);
</script>

<style scoped>
.tc {
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: var(--surface);
}

.tc--feature {
  width: 262px;
  height: 230px;
  padding: 16px 17px 14px;
  white-space: normal;
  background:
    radial-gradient(100% 80% at 100% 0%, rgba(242, 200, 121, 0.09) 0%, rgba(242, 200, 121, 0) 60%),
    var(--surface);
}

.tc--feature:active {
  border-color: rgba(242, 200, 121, 0.35);
}

.tc--row {
  padding: 14px 16px;
  gap: 2px;
}

.tc__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.tc__cat {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: var(--text-2);
}

.tc__dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
}

.tc__pages {
  font-size: 10px;
  color: var(--text-3);
}

.tc__title {
  display: block;
  margin-top: 12px;
  font-size: 21px;
  font-weight: 650;
  letter-spacing: 0.01em;
  line-height: 1.3;
  color: var(--text);
}

.tc--row .tc__title {
  margin-top: 5px;
  font-size: 16px;
  font-weight: 600;
}

.tc__sub {
  display: block;
  margin-top: 3px;
  font-size: 11.5px;
  color: var(--amber);
}

.tc__tldr {
  display: -webkit-box;
  margin-top: 10px;
  overflow: hidden;
  font-size: 12px;
  line-height: 1.7;
  color: var(--text-2);
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
}

.tc__row-bottom {
  display: flex;
  align-items: flex-end;
  gap: 12px;
  margin-top: 4px;
}

.tc__tldr-row {
  display: -webkit-box;
  flex: 1;
  overflow: hidden;
  font-size: 12.5px;
  line-height: 1.6;
  color: var(--text-2);
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.tc__arrow {
  flex: 0 0 auto;
  color: var(--text-3);
  font-size: 15px;
}

.tc__feature-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: auto;
  padding-top: 12px;
  border-top: 1px solid var(--line);
}

.tc__hint {
  font-size: 10px;
  letter-spacing: 0.12em;
  color: var(--text-3);
}
</style>
