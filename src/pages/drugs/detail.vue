<template>
  <view class="ng-page" :class="themeClass">
    <view class="shell">
      <view class="drug-top">
        <view class="back press" @click="goBack">‹</view>
        <view class="icon-btn press" @click="copyDose">复制</view>
      </view>

      <template v-if="drug">
        <view class="drug-body">
          <view class="drug-hero">
            <view class="drug-hero__meta">
              <view class="drug-hero__cat">
                <view class="drug-hero__dot" :style="{ backgroundColor: category.color }" />
                <text>{{ category.label }}</text>
              </view>
              <text class="drug-hero__chapter">{{ drug.source.chapter }}</text>
            </view>
            <text class="drug-title">{{ drug.name }}</text>
            <text v-if="drug.tradeNames?.length" class="drug-trade">商品名：{{ drug.tradeNames.join(" / ") }}</text>
            <text class="drug-indication">{{ drug.indication }}</text>
          </view>

          <view class="dose-card" :class="{ 'dose-card--pump': isPump }">
            <text class="dose-card__label">{{ isPump ? "泵入配置" : "常用剂量" }}</text>
            <text class="dose-card__text">{{ drug.dose }}</text>
            <text v-if="isPump" class="dose-card__hint">
              泵入需双人核对体重、浓度、速度；按病情心电/血压/血氧监护，并在泵上标注药名和速度。
            </text>
          </view>

          <view v-if="drug.notes?.length" class="notes">
            <text class="notes__title">注意</text>
            <view v-for="(note, index) in drug.notes" :key="index" class="note">
              <view class="note__bullet" />
              <text class="note__text">{{ note }}</text>
            </view>
          </view>

          <view class="source-card">
            <view class="source-card__top">
              <text class="source-card__label">SOURCE</text>
              <text class="source-card__pages">p.{{ drug.source.pages }}</text>
            </view>
            <text class="source-card__book">《住院医师夜班宝典》· 郭庆 主编（2022）</text>
            <text class="source-card__chapter">{{ drug.source.chapter }}</text>
            <text class="source-card__note">
              剂量与配制按原书整理，可能受 OCR 与版本影响；使用前请核对本院规范、药品说明书及患者体重/肝肾功能。
            </text>
          </view>

          <view v-if="related.length" class="related">
            <text class="related__title">同类药物</text>
            <view class="related__row">
              <view v-for="item in related" :key="item.id" class="chip" @click="openRelated(item.id)">
                {{ item.name }} →
              </view>
            </view>
          </view>

          <view class="bottom-space" />
        </view>

        <view class="actionbar">
          <view class="actionbar__inner">
            <view class="btn btn--primary actionbar__btn" @click="copyDose">
              {{ isPump ? "复制泵入方案" : "复制剂量" }}
            </view>
          </view>
        </view>
      </template>

      <view v-else class="notfound">
        <text class="notfound__mark">?</text>
        <text class="notfound__title">药物不存在</text>
        <text class="notfound__text">回到药物速查重新搜索。</text>
        <view class="btn btn--primary notfound__btn" @click="goList">回到药物速查</view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import { onLoad } from "@dcloudio/uni-app";
import { DRUG_CATEGORY_MAP, DRUGS, getDrug } from "@/data/drugs";
import { usePrefs } from "@/composables/prefs";
import type { Drug } from "@/types";

const { themeClass } = usePrefs();
const id = ref("");
const drug = computed<Drug | undefined>(() => getDrug(id.value));
const category = computed(() => (drug.value ? DRUG_CATEGORY_MAP[drug.value.category] : DRUG_CATEGORY_MAP.cardio));
const isPump = computed(() => drug.value?.category === "pump");
const related = computed(() => {
  if (!drug.value) return [];
  return DRUGS.filter((item) => item.id !== drug.value?.id && item.category === drug.value?.category).slice(0, 4);
});

onLoad((options) => {
  if (options?.id) {
    try {
      id.value = decodeURIComponent(options.id);
    } catch {
      id.value = options.id;
    }
  }
});

function goBack() {
  const pages = getCurrentPages();
  if (pages.length > 1) uni.navigateBack();
  else uni.reLaunch({ url: "/pages/drugs/index" });
}

function goList() {
  uni.reLaunch({ url: "/pages/drugs/index" });
}

function openRelated(drugId: string) {
  uni.navigateTo({ url: `/pages/drugs/detail?id=${encodeURIComponent(drugId)}` });
}

function copyDose() {
  if (!drug.value) return;
  const lines = [
    `【夜班速查·药物】${drug.value.name}`,
    drug.value.tradeNames?.length ? `商品名：${drug.value.tradeNames.join(" / ")}` : "",
    `适应证：${drug.value.indication}`,
    `${isPump.value ? "泵入配置" : "常用剂量"}：${drug.value.dose}`,
    ...(drug.value.notes ?? []).map((note) => `注意：${note}`),
    `来源：《住院医师夜班宝典》第 ${drug.value.source.pages} 页`,
    "仅供医疗专业人员参考，请核对本院规范、药品说明书及患者情况。",
  ].filter(Boolean);
  uni.setClipboardData({
    data: lines.join("\n"),
    success: () => uni.showToast({ title: "已复制", icon: "none", duration: 1000 }),
  });
}
</script>

<style scoped>
.drug-top {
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

.icon-btn {
  width: auto;
  padding: 0 14px;
  font-size: 12px;
  font-weight: 600;
}

.drug-body {
  padding-bottom: 0;
}

.drug-hero {
  padding: 20px 20px 0;
}

.drug-hero__meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.drug-hero__cat {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.1em;
  color: var(--text-2);
}

.drug-hero__dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
}

.drug-hero__chapter {
  overflow: hidden;
  font-size: 9px;
  color: var(--text-3);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.drug-title {
  display: block;
  margin-top: 16px;
  font-family: "Noto Serif SC", "Songti SC", STSong, serif;
  font-size: 32px;
  font-weight: 600;
  line-height: 1.3;
  color: var(--text);
}

.drug-trade {
  display: block;
  margin-top: 5px;
  font-size: 11px;
  color: var(--text-3);
}

.drug-indication {
  display: block;
  margin-top: 12px;
  font-size: 12.5px;
  line-height: 1.75;
  color: var(--text-2);
}

.dose-card {
  margin: 24px 20px 0;
  padding: 17px 16px;
  border: 1px solid rgba(242, 200, 121, 0.22);
  border-left: 3px solid var(--amber);
  border-radius: 4px 16px 16px 4px;
  background: linear-gradient(90deg, rgba(242, 200, 121, 0.09), rgba(242, 200, 121, 0.02));
}

.dose-card--pump {
  border-color: rgba(255, 122, 122, 0.26);
  border-left-color: var(--danger);
  background: linear-gradient(90deg, rgba(255, 122, 122, 0.09), rgba(255, 122, 122, 0.02));
}

.dose-card__label {
  display: block;
  margin-bottom: 7px;
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.16em;
  color: var(--amber);
}

.dose-card--pump .dose-card__label {
  color: var(--danger);
}

.dose-card__text {
  display: block;
  font-size: 14px;
  line-height: 1.85;
  color: var(--text);
}

.dose-card__hint {
  display: block;
  margin-top: 9px;
  padding-top: 9px;
  border-top: 1px solid var(--line);
  font-size: 10px;
  line-height: 1.7;
  color: var(--text-3);
}

.notes {
  margin: 22px 20px 0;
}

.notes__title {
  display: block;
  margin-bottom: 9px;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.14em;
  color: var(--amber);
}

.note {
  display: flex;
  gap: 9px;
  margin-bottom: 8px;
}

.note__bullet {
  flex: 0 0 auto;
  width: 4px;
  height: 4px;
  margin-top: 0.72em;
  border-radius: 50%;
  background: var(--amber);
}

.note__text {
  flex: 1;
  font-size: 12px;
  line-height: 1.75;
  color: var(--text-2);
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
  font-size: 12px;
  font-weight: 600;
  color: var(--text);
}

.source-card__chapter {
  display: block;
  margin-top: 2px;
  font-size: 10.5px;
  color: var(--text-3);
}

.source-card__note {
  display: block;
  margin-top: 9px;
  padding-top: 9px;
  border-top: 1px solid var(--line);
  font-size: 9.5px;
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
  height: calc(90px + env(safe-area-inset-bottom));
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

.actionbar__inner {
  width: 100%;
  max-width: 528px;
  padding: 6px 0 10px;
}

.actionbar__btn {
  width: 100%;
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
  width: 180px;
  margin-top: 20px;
}
</style>
