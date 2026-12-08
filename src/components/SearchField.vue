<template>
  <view class="sf" :class="{ 'sf--focused': focused }">
    <view class="search-glyph" />
    <input
      class="sf__input"
      :value="modelValue"
      :focus="autofocus"
      :placeholder="placeholder"
      placeholder-class="sf__ph"
      confirm-type="search"
      :cursor-spacing="16"
      @input="onInput"
      @focus="focused = true"
      @blur="focused = false"
      @confirm="$emit('confirm')"
    />
    <view v-if="modelValue" class="sf__clear press" @click="clear">×</view>
  </view>
</template>

<script setup lang="ts">
import { ref } from "vue";

withDefaults(
  defineProps<{
    modelValue: string;
    placeholder?: string;
    autofocus?: boolean;
  }>(),
  {
    placeholder: "搜索症状、体征或药物",
    autofocus: false,
  },
);

const emit = defineEmits<{
  (e: "update:modelValue", value: string): void;
  (e: "confirm"): void;
}>();

const focused = ref(false);

function onInput(event: any) {
  emit("update:modelValue", event.detail.value as string);
}

function clear() {
  emit("update:modelValue", "");
}
</script>

<style scoped>
.sf {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 48px;
  padding: 0 14px;
  border: 1px solid var(--line);
  border-radius: 15px;
  background: var(--surface);
  transition: border-color 0.18s ease, background 0.18s ease;
}

.sf--focused {
  border-color: rgba(242, 200, 121, 0.45);
  background: var(--surface-2);
}

.sf__input {
  flex: 1;
  height: 46px;
  min-width: 0;
  color: var(--text);
  font-size: 15px;
  line-height: 46px;
  background: transparent;
}

.sf__ph {
  color: var(--text-3);
  font-size: 14px;
}

.sf__clear {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: var(--surface-3);
  color: var(--text-2);
  font-size: 16px;
  line-height: 1;
}
</style>
