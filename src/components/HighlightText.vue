<template>
  <text class="hl">
    <text v-for="(part, index) in parts" :key="index" :class="{ 'hl__mark': part.hit }">{{ part.text }}</text>
  </text>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { splitHighlight } from "@/utils/search";

const props = defineProps<{ text: string; terms: string[] }>();
const parts = computed(() => splitHighlight(props.text, props.terms));
</script>

<style scoped>
.hl {
  display: inline;
}

.hl__mark {
  color: var(--amber);
  font-weight: 600;
}
</style>
