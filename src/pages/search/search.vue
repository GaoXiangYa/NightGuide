<template>
  <view class="ng-page" :class="themeClass">
    <view class="shell">
      <view class="search-head">
        <view class="back press" @click="goBack">‹</view>
        <view class="search-head__field">
          <SearchField
            v-model="query"
            :autofocus="false"
            :placeholder="categoryMeta ? `在「${categoryMeta.short}」中搜索` : '搜索症状 / 药物，如「发烧怎么办」'"
            @confirm="commit"
          />
        </view>
      </view>

      <view v-if="categoryMeta" class="scope">
        <text class="scope__label">范围</text>
        <view class="scope__chip">
          <view class="scope__dot" :style="{ backgroundColor: categoryMeta.color }" />
          <text>{{ categoryMeta.label }}</text>
        </view>
        <text class="scope__clear" @click="clearCategory">清除</text>
      </view>

      <!-- 空闲态 -->
      <template v-if="!query.trim()">
        <view v-if="!categoryMeta && !showAll" class="idle-block">
          <text class="idle-kicker">TRY SAYING</text>
          <text class="idle-title">口语化也能搜</text>
          <view class="example-row">
            <view v-for="example in examples" :key="example" class="chip" @click="useExample(example)">
              {{ example }}
            </view>
          </view>
        </view>

        <view v-if="listGroups.length" class="category-list">
          <view class="list-head">
            <text class="list-head__title">{{ categoryMeta?.label || "全部条目" }} · {{ listTopics.length }} 条</text>
          </view>
          <view v-for="group in listGroups" :key="group.meta.id" class="cat-group">
            <view v-if="!categoryMeta" class="cat-group__head">
              <view class="cat-group__dot" :style="{ backgroundColor: group.meta.color }" />
              <text class="cat-group__name">{{ group.meta.label }}</text>
              <text class="cat-group__count mono-num">{{ group.topics.length }}</text>
            </view>
            <view v-for="topic in group.topics" :key="topic.id" class="cat-row press" @click="openTopic(topic.id)">
              <view class="cat-row__main">
                <text class="cat-row__title">{{ topic.title }}</text>
                <text class="cat-row__sub">{{ topic.subtitle }}</text>
              </view>
              <text class="cat-row__arrow">→</text>
            </view>
          </view>
        </view>

        <template v-if="!listTopics.length">
          <view class="idle-block">
            <text class="idle-kicker">HOT QUERIES</text>
            <text class="idle-title">夜班高频</text>
            <view class="hot-list">
              <view v-for="(item, index) in hotQueries" :key="item" class="hot press" @click="useExample(item)">
                <text class="hot__index mono-num">{{ String(index + 1).padStart(2, "0") }}</text>
                <text class="hot__text">{{ item }}</text>
                <text class="hot__arrow">↗</text>
              </view>
            </view>
          </view>

          <view v-if="recentTopics.length" class="idle-block">
            <text class="idle-kicker">RECENT</text>
            <text class="idle-title">最近查看</text>
            <view class="recent-mini">
              <view v-for="topic in recentTopics" :key="topic.id" class="recent-mini__row press" @click="openTopic(topic.id)">
                <text class="recent-mini__title">{{ topic.title }}</text>
                <text class="recent-mini__sub">{{ topic.subtitle }}</text>
                <text class="recent-mini__arrow">→</text>
              </view>
            </view>
          </view>

          <view class="browse-all" @click="showAll = true">
            <text>浏览全部 {{ totalCount }} 个条目</text>
            <text>→</text>
          </view>

          <view class="search-tip">
            <text class="search-tip__title">搜索小提示</text>
            <text class="search-tip__text">
              支持口语：发烧、拉肚子、喘不上气、血钾高、睡不着；也支持药名/商品名：胺碘酮、速尿、可达龙；还支持拼音 fashao、fs。结果按标题、别名、正文相关度排序。
            </text>
          </view>
        </template>

        <view class="search-footer">内容仅供医疗专业人员参考 · 请结合本院规范</view>
      </template>

      <!-- 结果态 -->
      <template v-else>
        <view class="result-head">
          <text class="result-head__count">
            <text class="result-head__num mono-num">{{ visibleTopicHits.length + drugHits.length }}</text>
            条结果
          </text>
          <text class="result-head__q">“{{ query.trim() }}”</text>
        </view>

        <view v-if="visibleTopicHits.length || drugHits.length">
          <view v-if="drugHits.length" class="drug-results">
            <view class="drug-results__head">
              <text class="drug-results__title">药物速查</text>
              <text class="drug-results__count">{{ drugHits.length }} 条</text>
            </view>
            <view
              v-for="hit in drugHits"
              :key="hit.drug.id"
              class="drug-card card press"
              @click="openDrug(hit.drug.id)"
            >
              <view class="drug-card__top">
                <text class="drug-card__cat">{{ drugCategoryLabel(hit.drug.category) }}</text>
                <text v-if="hit.drug.tradeNames?.length" class="drug-card__trade">{{ hit.drug.tradeNames.join(" / ") }}</text>
              </view>
              <view class="drug-card__name">
                <HighlightText :text="hit.drug.name" :terms="terms" />
              </view>
              <text class="drug-card__ind">{{ hit.drug.indication }}</text>
              <text class="drug-card__dose">{{ hit.drug.dose }}</text>
            </view>
          </view>

          <view v-if="drugHits.length && visibleTopicHits.length" class="result-section-label">
            相关条目
          </view>

          <view v-if="visibleTopicHits.length" class="result-list">
            <view v-for="hit in visibleTopicHits" :key="hit.topic.id" class="result card press" @click="openTopic(hit.topic.id)">
              <view class="result__top">
                <view class="result__cat">
                  <view class="result__dot" :style="{ backgroundColor: categoryColor(hit.topic.category) }" />
                  <text>{{ categoryLabel(hit.topic.category) }}</text>
                </view>
                <text v-if="hit.matchedSection" class="result__match">命中 · {{ hit.matchedSection }}</text>
                <text v-else-if="hit.weak" class="result__match">正文相关</text>
              </view>
              <view class="result__title">
                <HighlightText :text="hit.topic.title" :terms="terms" />
              </view>
              <text class="result__sub">{{ hit.topic.subtitle }}</text>
              <view class="result__snippet">
                <HighlightText :text="hit.snippet" :terms="terms" />
              </view>
              <view class="result__foot">
                <text class="result__tags">{{ hit.topic.tags.slice(0, 3).join(" · ") }}</text>
                <text class="result__pages">p.{{ hit.topic.source.pages }} →</text>
              </view>
            </view>
          </view>
        </view>

        <view v-else class="empty">
          <text class="empty__mark">?</text>
          <text class="empty__title">没有找到「{{ query.trim() }}」</text>
          <text class="empty__text">试试更口语的描述，或从下面的高频入口进入。</text>
          <view class="example-row example-row--center">
            <view v-for="item in fallbackQueries" :key="item" class="chip" @click="useExample(item)">{{ item }}</view>
          </view>
        </view>
      </template>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import { onLoad } from "@dcloudio/uni-app";
import SearchField from "@/components/SearchField.vue";
import HighlightText from "@/components/HighlightText.vue";
import { CATEGORIES, CATEGORY_MAP } from "@/data/categories";
import { DRUGS, DRUG_CATEGORY_MAP } from "@/data/drugs";
import { searchDrugs } from "@/utils/drugSearch";
import { TOPICS, getTopic } from "@/data";
import { HOT_QUERIES, SEARCH_EXAMPLES, normalizeQuery, searchTopics } from "@/utils/search";
import { usePrefs } from "@/composables/prefs";
import { useLibrary } from "@/composables/library";

const { themeClass } = usePrefs();
const { recents, addRecent } = useLibrary();

const query = ref("");
const initialQuery = ref("");
const category = ref("");
const showAll = ref(false);

onLoad((options) => {
  if (options?.q) {
    try {
      query.value = decodeURIComponent(options.q);
    } catch {
      query.value = options.q;
    }
    initialQuery.value = query.value;
  }
  if (options?.category) category.value = options.category;
  if (options?.all) showAll.value = true;
});

const categoryMeta = computed(() => (category.value ? CATEGORY_MAP[category.value as keyof typeof CATEGORY_MAP] : undefined));

const categoryTopics = computed(() =>
  category.value ? TOPICS.filter((topic) => topic.category === category.value) : [],
);

const listTopics = computed(() => {
  if (category.value) return categoryTopics.value;
  return showAll.value ? TOPICS : [];
});

const listGroups = computed(() => {
  const list = listTopics.value;
  return CATEGORIES.map((meta) => ({
    meta,
    topics: list.filter((topic) => topic.category === meta.id),
  })).filter((group) => group.topics.length > 0);
});

const totalCount = TOPICS.length;

const hits = computed(() => searchTopics(TOPICS, query.value, category.value || undefined));
const drugHits = computed(() => searchDrugs(DRUGS, query.value, category.value || undefined));

const visibleTopicHits = computed(() => {
  // 药名强命中时，症状条目里的弱正文匹配会淹没药物结果，只保留强相关条目。
  const strongDrug = drugHits.value.some((hit) => hit.score >= 100);
  if (strongDrug) return hits.value.filter((hit) => !hit.weak).slice(0, 3);
  return hits.value;
});

const terms = computed(() => {
  const raw = query.value.trim();
  const normalized = normalizeQuery(raw);
  return Array.from(new Set([raw, normalized].filter(Boolean)));
});

const examples = SEARCH_EXAMPLES;
const hotQueries = HOT_QUERIES.slice(0, 6);
const fallbackQueries = ["发烧", "低钾", "胸痛", "呼吸困难", "上消化道出血"];

const recentTopics = computed(() =>
  recents.value
    .map((id) => getTopic(id))
    .filter((topic): topic is NonNullable<typeof topic> => Boolean(topic))
    .slice(0, 3),
);

function categoryLabel(id: string) {
  return CATEGORY_MAP[id as keyof typeof CATEGORY_MAP]?.short ?? "";
}

function categoryColor(id: string) {
  return CATEGORY_MAP[id as keyof typeof CATEGORY_MAP]?.color ?? "var(--amber)";
}

function drugCategoryLabel(id: string) {
  return DRUG_CATEGORY_MAP[id as keyof typeof DRUG_CATEGORY_MAP]?.short ?? "";
}

function useExample(value: string) {
  showAll.value = false;
  query.value = value;
}

function commit() {
  // 结果由 computed 实时给出；这里只收起键盘的语义入口。
  uni.hideKeyboard();
}

function clearCategory() {
  category.value = "";
}

function goBack() {
  const pages = getCurrentPages();
  if (pages.length > 1) uni.navigateBack();
  else uni.reLaunch({ url: "/pages/index/index" });
}

function openTopic(id: string) {
  addRecent(id);
  uni.navigateTo({ url: `/pages/topic/detail?id=${encodeURIComponent(id)}` });
}

function openDrug(id: string) {
  uni.navigateTo({ url: `/pages/drugs/detail?id=${encodeURIComponent(id)}` });
}
</script>

<style scoped>
.search-head {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: calc(var(--status-bar-height) + 12px) 18px 10px;
}

.back {
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  margin-top: 5px;
  border: 1px solid var(--line);
  border-radius: 50%;
  color: var(--text-2);
  font-size: 24px;
  line-height: 1;
  padding-bottom: 3px;
}

.search-head__field {
  flex: 1;
  min-width: 0;
}

.scope {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 2px 20px 0;
}

.scope__label {
  font-size: 10px;
  color: var(--text-3);
}

.scope__chip {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 26px;
  padding: 0 10px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--surface);
  font-size: 11px;
  color: var(--text-2);
}

.scope__dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
}

.scope__clear {
  margin-left: auto;
  font-size: 11px;
  color: var(--amber);
}

.idle-block {
  padding: 34px 20px 0;
}

.idle-kicker {
  display: block;
  margin-bottom: 4px;
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.18em;
  color: var(--amber);
}

.idle-title {
  display: block;
  font-size: 20px;
  font-weight: 650;
  color: var(--text);
}

.example-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 14px;
}

.example-row--center {
  justify-content: center;
}

.hot-list {
  margin-top: 14px;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 16px;
  background: var(--surface);
}

.hot {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 52px;
  padding: 0 15px;
  border-bottom: 1px solid var(--line);
}

.hot:last-child {
  border-bottom: none;
}

.hot__index {
  width: 20px;
  font-size: 10px;
  color: var(--text-3);
}

.hot__text {
  flex: 1;
  font-size: 14px;
  color: var(--text);
}

.hot__arrow {
  color: var(--text-3);
  font-size: 14px;
}

.category-list {
  padding: 20px;
}

.list-head {
  margin-bottom: 10px;
}

.list-head__title {
  font-size: 11px;
  color: var(--text-3);
}

.cat-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 13px 0;
  border-bottom: 1px solid var(--line);
}

.cat-row__main {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 2px;
}

.cat-group {
  margin-top: 6px;
}

.cat-group__head {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-top: 18px;
  padding-bottom: 7px;
  border-bottom: 1px solid var(--line);
}

.cat-group__dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
}

.cat-group__name {
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: var(--text-2);
}

.cat-group__count {
  margin-left: auto;
  font-size: 9px;
  color: var(--text-3);
}

.cat-row__title {
  font-size: 15px;
  font-weight: 600;
  color: var(--text);
}

.cat-row__sub {
  font-size: 11px;
  color: var(--text-3);
}

.cat-row__arrow {
  color: var(--text-3);
}

.recent-mini {
  margin-top: 12px;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 16px;
  background: var(--surface);
}

.recent-mini__row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 15px;
  border-bottom: 1px solid var(--line);
}

.recent-mini__row:last-child {
  border-bottom: none;
}

.recent-mini__title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text);
}

.recent-mini__sub {
  flex: 1;
  overflow: hidden;
  font-size: 10.5px;
  color: var(--text-3);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.recent-mini__arrow {
  color: var(--text-3);
}

.browse-all {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 26px 20px 0;
  padding: 13px 15px;
  border: 1px solid rgba(242, 200, 121, 0.2);
  border-radius: 12px;
  background: var(--amber-weak);
  color: var(--amber);
  font-size: 11.5px;
}

.search-tip {
  margin: 34px 20px 0;
  padding: 15px;
  border: 1px dashed var(--line-strong);
  border-radius: 14px;
}

.search-tip__title {
  display: block;
  margin-bottom: 4px;
  font-size: 11px;
  font-weight: 600;
  color: var(--text-2);
}

.search-tip__text {
  display: block;
  font-size: 11px;
  line-height: 1.75;
  color: var(--text-3);
}

.search-footer {
  padding: 40px 20px 30px;
  font-size: 9.5px;
  color: var(--text-3);
  text-align: center;
}

.result-head {
  display: flex;
  align-items: baseline;
  gap: 8px;
  padding: 16px 20px 12px;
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

.result-section-label {
  padding: 10px 20px 9px;
  font-size: 9.5px;
  font-weight: 600;
  letter-spacing: 0.14em;
  color: var(--text-3);
}

.result-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 0 20px 40px;
}

.result {
  padding: 15px 16px 13px;
}

.result:active {
  border-color: rgba(242, 200, 121, 0.35);
}

.result__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.result__cat {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: var(--text-2);
}

.result__dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
}

.result__match {
  overflow: hidden;
  font-size: 9.5px;
  color: var(--amber);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.result__title {
  margin-top: 8px;
  font-size: 19px;
  font-weight: 650;
  line-height: 1.35;
  color: var(--text);
}

.result__sub {
  display: block;
  margin-top: 2px;
  font-size: 11px;
  color: var(--text-3);
}

.result__snippet {
  margin-top: 8px;
  font-size: 11.5px;
  line-height: 1.7;
  color: var(--text-2);
}

.result__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: 10px;
  padding-top: 9px;
  border-top: 1px solid var(--line);
}

.result__tags,
.result__pages {
  overflow: hidden;
  font-size: 9px;
  color: var(--text-3);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.drug-results {
  padding: 4px 20px 40px;
}

.drug-results__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin: 6px 0 10px;
}

.drug-results__title {
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.14em;
  color: var(--amber);
}

.drug-results__count {
  font-size: 9px;
  color: var(--text-3);
}

.drug-card {
  display: flex;
  flex-direction: column;
  margin-bottom: 9px;
  padding: 13px 15px;
}

.drug-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.drug-card__cat {
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: var(--text-3);
}

.drug-card__trade {
  overflow: hidden;
  font-size: 9px;
  color: var(--text-3);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.drug-card__name {
  margin-top: 3px;
  font-size: 17px;
  font-weight: 650;
  color: var(--text);
}

.drug-card__ind {
  display: block;
  margin-top: 3px;
  font-size: 10.5px;
  line-height: 1.6;
  color: var(--text-2);
}

.drug-card__dose {
  display: block;
  margin-top: 5px;
  font-size: 10px;
  line-height: 1.6;
  color: var(--teal);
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
  font-family: "Noto Serif SC", serif;
  font-size: 22px;
}

.empty__title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text);
}

.empty__text {
  margin-top: 6px;
  font-size: 12px;
  line-height: 1.7;
  color: var(--text-3);
}
</style>
