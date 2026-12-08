<template>
  <view class="blk">
    <template v-if="block.type === 'p'">
      <text class="p">{{ block.text }}</text>
    </template>

    <template v-else-if="block.type === 'list'">
      <view v-for="(item, index) in block.items" :key="index" class="li">
        <view class="li__dot" />
        <text class="li__text">{{ item }}</text>
      </view>
    </template>

    <template v-else-if="block.type === 'steps'">
      <view v-for="(step, index) in block.items" :key="index" class="step">
        <view class="step__num mono-num">{{ index + 1 }}</view>
        <view class="step__body">
          <text class="step__title">{{ step.title }}</text>
          <text class="step__text">{{ step.text }}</text>
        </view>
      </view>
    </template>

    <template v-else-if="block.type === 'orders'">
      <view v-for="(group, gi) in block.groups" :key="gi" class="og">
        <view class="og__head">
          <text class="og__title">{{ group.title }}</text>
        </view>
        <text v-if="group.note" class="og__note">{{ group.note }}</text>
        <view v-for="(item, ii) in group.items" :key="ii" class="order">
          <text class="order__mark" :class="{ 'order__mark--alt': item.alt }">{{ item.alt ? "或" : "＋" }}</text>
          <view class="order__body">
            <text class="order__name">{{ item.name }}</text>
            <text v-if="item.detail" class="order__detail">{{ item.detail }}</text>
          </view>
        </view>
      </view>
    </template>

    <template v-else-if="block.type === 'alert'">
      <view class="alert" :class="`alert--${block.tone}`">
        <view class="alert__icon">{{ block.tone === "danger" ? "!" : block.tone === "warn" ? "△" : "i" }}</view>
        <view class="alert__body">
          <text v-if="block.title" class="alert__title">{{ block.title }}</text>
          <text class="alert__text">{{ block.text }}</text>
        </view>
      </view>
    </template>

    <template v-else-if="block.type === 'kv'">
      <view class="kv">
        <view v-for="(row, index) in block.rows" :key="index" class="kv__row">
          <text class="kv__k">{{ row.k }}</text>
          <text class="kv__v">{{ row.v }}</text>
        </view>
      </view>
    </template>
  </view>
</template>

<script setup lang="ts">
import type { Block } from "@/types";

defineProps<{ block: Block }>();
</script>

<style scoped>
.blk {
  display: block;
}

.p {
  display: block;
  margin: 0 0 12px;
  font-size: 1em;
  line-height: 1.82;
  color: var(--text-2);
  text-align: justify;
}

.p:last-child {
  margin-bottom: 0;
}

.li {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  margin-bottom: 9px;
}

.li__dot {
  flex: 0 0 auto;
  width: 4px;
  height: 4px;
  margin-top: 0.72em;
  border-radius: 50%;
  background: var(--amber);
}

.li__text {
  flex: 1;
  font-size: 0.98em;
  line-height: 1.75;
  color: var(--text-2);
}

.step {
  display: flex;
  gap: 12px;
  margin-bottom: 14px;
}

.step__num {
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  margin-top: 2px;
  border: 1px solid rgba(242, 200, 121, 0.32);
  border-radius: 50%;
  background: var(--amber-weak);
  color: var(--amber);
  font-size: 11px;
  font-weight: 600;
}

.step__body {
  flex: 1;
}

.step__title {
  display: block;
  margin-bottom: 2px;
  font-size: 0.98em;
  font-weight: 600;
  color: var(--text);
}

.step__text {
  display: block;
  font-size: 0.93em;
  line-height: 1.72;
  color: var(--text-2);
}

.og {
  margin-bottom: 14px;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--surface);
}

.og:last-child {
  margin-bottom: 0;
}

.og__head {
  padding: 10px 14px;
  border-bottom: 1px solid var(--line);
  background: linear-gradient(90deg, rgba(242, 200, 121, 0.1), rgba(242, 200, 121, 0.02));
}

.og__title {
  font-size: 0.82em;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: var(--amber);
}

.og__note {
  display: block;
  padding: 9px 14px 0;
  font-size: 0.8em;
  line-height: 1.6;
  color: var(--text-3);
}

.order {
  display: flex;
  gap: 9px;
  padding: 11px 14px;
  border-top: 1px solid var(--line);
}

.og__head + .order {
  border-top: none;
}

.order__mark {
  flex: 0 0 auto;
  width: 14px;
  margin-top: 1px;
  color: var(--teal);
  font-size: 0.8em;
  line-height: 1.6;
  text-align: center;
}

.order__mark--alt {
  color: var(--text-3);
  font-size: 0.72em;
}

.order__body {
  flex: 1;
  min-width: 0;
}

.order__name {
  display: block;
  font-size: 0.94em;
  font-weight: 550;
  line-height: 1.55;
  color: var(--text);
}

.order__detail {
  display: block;
  margin-top: 2px;
  font-size: 0.82em;
  line-height: 1.6;
  color: var(--teal);
}

.alert {
  display: flex;
  gap: 10px;
  margin: 4px 0 14px;
  padding: 12px 14px;
  border: 1px solid var(--line);
  border-radius: 14px;
}

.alert--danger {
  border-color: rgba(255, 122, 122, 0.24);
  background: var(--danger-weak);
}

.alert--warn {
  border-color: rgba(245, 184, 76, 0.24);
  background: var(--warn-weak);
}

.alert--info {
  border-color: rgba(110, 231, 216, 0.2);
  background: var(--teal-weak);
}

.alert__icon {
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  margin-top: 1px;
  border-radius: 50%;
  font-size: 11px;
  font-weight: 700;
}

.alert--danger .alert__icon {
  background: rgba(255, 122, 122, 0.18);
  color: var(--danger);
}

.alert--warn .alert__icon {
  background: rgba(245, 184, 76, 0.16);
  color: var(--warn);
}

.alert--info .alert__icon {
  background: rgba(110, 231, 216, 0.14);
  color: var(--teal);
}

.alert__body {
  flex: 1;
}

.alert__title {
  display: block;
  margin-bottom: 2px;
  font-size: 0.86em;
  font-weight: 600;
  color: var(--text);
}

.alert__text {
  display: block;
  font-size: 0.84em;
  line-height: 1.7;
  color: var(--text-2);
}

.kv {
  overflow: hidden;
  margin-bottom: 12px;
  border: 1px solid var(--line);
  border-radius: 14px;
}

.kv__row {
  display: flex;
  gap: 12px;
  padding: 10px 14px;
  border-bottom: 1px solid var(--line);
}

.kv__row:last-child {
  border-bottom: none;
}

.kv__k {
  flex: 0 0 34%;
  font-size: 0.84em;
  color: var(--text-3);
}

.kv__v {
  flex: 1;
  font-size: 0.88em;
  color: var(--text);
}
</style>
