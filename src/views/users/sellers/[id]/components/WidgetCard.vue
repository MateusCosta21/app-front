<template>
  <div class="bg-body p-2 rounded">
    <h5 class="mb-1">{{ item.statistic }}</h5>
    <p class="text-muted mb-0">{{ item.title }}</p>
  </div>
</template>

<script setup lang="ts">
import type { PropType } from "vue";
import type { WidgetType } from "@/views/users/sellers/[id]/components/types";

defineProps({
  item: {
    type: Object as PropType<WidgetType>,
    required: true
  }
});
</script>