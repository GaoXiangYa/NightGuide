<template>
  <view class="ng-page" :class="themeClass">
    <view class="shell">
      <view class="drug-head">
        <text class="eyebrow">DRUG REFERENCE</text>
        <view class="drug-head__row">
          <text class="drug-title">药物速查</text>
          <text class="drug-head__count mono-num">{{ drugCount }}</text>
        </view>
        <text class="drug-head__sub">第五章常用药 · 第六章静脉泵配置</text>
        <view class="drug-head__search">
          <SearchField v-model="query" placeholder="搜索药名 / 商品名 / 适应证，如「胺碘酮」" />
        </view>
      </view>

      <scroll-view class="chip-row" scroll-x :show-scrollbar="false">
        <view class="chip-row__inner">
          <view class="chip" :class="{ 'chip--amber': !category }" @click="category = ''">全部 {{ drugCount }}</view>
          <view
            v-for="item in categoryChips"
            :key="item.meta.id"
            class="chip"
            :class="{ 'chip--amber': category === item.meta.id }"
            @click="category = item.meta.id"
          >
            <view class="chip__dot" :style="{ backgroundColor: item.meta.color }" />
            {{ item.meta.short }} {{ item.count }}
          </view>
        </view>
      </scroll-view>

      <template v-if="query.trim()">
        <view class="result-head">
          <text class="result-head__count">
            <text class="result-head__num mono-num">{{ hits.length }}</text>
            条药物结果
          </text>
          <text class="result-head__q">“{{ query.trim() }}”</text>
        </view>

        <view v-if="hits.length" class="drug-list">
          <view v-for="hit in hits" :key="hit.drug.id" class="drug-item press" @click="openDrug(hit.drug.id)">
            <view class="drug-item__top">
              <view class="drug-item__name">
                <HighlightText :text="hit.drug.name" :terms="terms" />
              </view>
              <text class="drug-item__cat">{{ categoryLabel(hit.drug.category) }}</text>
            </view>
            <text v-if="hit.drug.tradeNames?.length" class="drug-item__trade">{{ hit.drug.tradeNames.join(" / ") }}</text>
            <text class="drug-item__ind">{{ hit.drug.indication }}</text>
            <text class="drug-item__dose">{{ hit.drug.dose }}</text>
          </view>
        </view>

        <view v-else class="empty">
          <text class="empty__mark">?</text>
          <text class="empty__title">没有找到「{{ query.trim() }}」</text>
          <text class="empty__text">试试通用名、商品名或拼音，如「速尿」「可达龙」「andiantong」。</text>
        </view>
      </template>

      <template v-else>
        <view v-for="group in groups" :key="group.meta.id" class="drug-group">
          <view class="drug-group__head">
            <view class="drug-group__dot" :style="{ backgroundColor: group.meta.color }" />
            <text class="drug-group__name">{{ group.meta.label }}</text>
            <text class="drug-group__count mono-num">{{ group.drugs.length }}</text>
          </view>
          <view v-for="drug in group.drugs" :key="drug.id" class="drug-item press" @click="openDrug(drug.id)">
            <view class="drug-item__top">
              <text class="drug-item__name">{{ drug.name }}</text>
              <text class="drug-item__cat">{{ group.meta.short }}</text>
            </view>
            <text v-if="drug.tradeNames?.length" class="drug-item__trade">{{ drug.tradeNames.join(" / ") }}</text>
            <text class="drug-item__ind">{{ drug.indication }}</text>
            <text class="drug-item__dose">{{ drug.dose }}</text>
          </view>
        </view>

        <view class="drug-footer">
          <text>第五章药物按科室去重收录（130 条）；中成药、重复医嘱及极少数 OCR 无法辨认的条目未收。</text>
          <text>剂量与泵入方案按原书整理，使用前请核对本院规范、药品说明书及患者体重/肝肾功能。</text>
        </view>
      </template>

      <view class="tabbar-spacer" />
    </view>

    <TabBar active="drugs" />
  </view>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import SearchField from "@/components/SearchField.vue";
import HighlightText from "@/components/HighlightText.vue";
import TabBar from "@/components/TabBar.vue";
import { DRUGS, DRUG_CATEGORIES, DRUG_CATEGORY_MAP, DRUG_COUNT } from "@/data/drugs";
import { searchDrugs } from "@/utils/drugSearch";
import { usePrefs } from "@/composables/prefs";
import type { DrugCategoryId } from "@/types";

const { themeClass } = usePrefs();

const query = ref("");
const category = ref<DrugCategoryId | "">("");

const drugCount = DRUG_COUNT;

const categoryChips = computed(() =>
  DRUG_CATEGORIES.map((meta) => ({
    meta,
    count: DRUGS.filter((drug) => drug.category === meta.id).length,
  })).filter((item) => item.count > 0),
);

const hits = computed(() => searchDrugs(DRUGS, query.value, category.value || undefined));

const terms = computed(() => {
  const raw = query.value.trim();
  const normalized = raw.toLowerCase();
  return Array.from(new Set([raw, normalized].filter(Boolean)));
});

const groups = computed(() =>
  DRUG_CATEGORIES.map((meta) => ({
    meta,
    drugs: DRUGS.filter((drug) => drug.category === meta.id && (!category.value || drug.category === category.value)),
  })).filter((group) => group.drugs.length > 0),
);

function categoryLabel(id: DrugCategoryId) {
  return DRUG_CATEGORY_MAP[id]?.short ?? "";
}

function openDrug(id: string) {
  uni.navigateTo({ url: `/pages/drugs/detail?id=${encodeURIComponent(id)}` });
}
</script>

<style scoped>
.drug-head {
  padding: calc(var(--status-bar-height) + 26px) 20px 0;
}

.drug-head__row {
  display: flex;
  align-items: baseline;
  gap: 10px;
  margin-top: 8px;
}

.drug-title {
  font-family: "Noto Serif SC", "Songti SC", STSong, serif;
  font-size: 34px;
  font-weight: 600;
  line-height: 1.25;
  color: var(--text);
}

.drug-head__count {
  font-size: 14px;
  font-weight: 300;
  color: var(--text-3);
}

.drug-head__sub {
  display: block;
  margin-top: 6px;
  font-size: 11px;
  color: var(--text-3);
}

.drug-head__search {
  margin-top: 18px;
}

.chip-row {
  margin-top: 14px;
  padding: 0 20px;
  white-space: nowrap;
}

.chip-row__inner {
  display: inline-flex;
  gap: 8px;
  padding-right: 20px;
}

.chip__dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
}

.result-head {
  display: flex;
  align-items: baseline;
  gap: 8px;
  padding: 20px 20px 10px;
}

.result-head__count {
  font-size: 11px;
  color: var(--text-3);
}

.result-head__num {
  margin-right: 3px;
  font-size: 17px;
  font-weight: 600;
  color: var(--text);
}

.result-head__q {
  overflow: hidden;
  font-size: 11px;
  color: var(--amber);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.drug-list {
  padding: 0 20px;
}

.drug-group {
  padding: 0 20px;
}

.drug-group__head {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-top: 24px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--line);
}

.drug-group__dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
}

.drug-group__name {
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: var(--text-2);
}

.drug-group__count {
  margin-left: auto;
  font-size: 9px;
  color: var(--text-3);
}

.drug-item {
  padding: 13px 0;
  border-bottom: 1px solid var(--line);
}

.drug-item:active {
  opacity: 0.7;
}

.drug-item__top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
}

.drug-item__name {
  font-size: 16px;
  font-weight: 600;
  color: var(--text);
}

.drug-item__cat {
  flex: 0 0 auto;
  font-size: 9px;
  color: var(--text-3);
}

.drug-item__trade {
  display: block;
  margin-top: 1px;
  font-size: 9.5px;
  color: var(--text-3);
}

.drug-item__ind {
  display: block;
  margin-top: 4px;
  font-size: 10.5px;
  line-height: 1.6;
  color: var(--text-2);
}

.drug-item__dose {
  display: block;
  margin-top: 3px;
  font-size: 10px;
  line-height: 1.6;
  color: var(--teal);
}

.drug-footer {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 34px 20px 0;
  font-size: 9.5px;
  line-height: 1.7;
  color: var(--text-3);
}

.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 70px 30px;
  text-align: center;
}

.empty__mark {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 46px;
  height: 46px;
  margin-bottom: 16px;
  border: 1px solid var(--line);
  border-radius: 50%;
  color: var(--text-3);
  font-size: 22px;
}

.empty__title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text);
}

.empty__text {
  max-width: 260px;
  margin-top: 6px;
  font-size: 11.5px;
  line-height: 1.7;
  color: var(--text-3);
}

.tabbar-spacer {
  height: calc(86px + env(safe-area-inset-bottom));
}
</style>
