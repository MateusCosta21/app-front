<template>
  <div class="d-flex align-items-center gap-3">
    <div class="avatar bg-light d-flex align-items-center justify-content-center rounded">
      <Icon :icon="item.icon" class="fs-35 text-primary" />
    </div>
    <div>
      <p class="text-dark fw-medium fs-16 mb-1">{{ item.title }}</p>
      <p class="mb-0">{{ item.caption }}</p>
    </div>
  </div>
</template>
<script setup lang="ts">
import { Icon } from '@iconify/vue';
import type { PropType } from 'vue';
import type { InfoWidgetsType } from '@/views/ecommerce/products/[id]/components/types';

defineProps({
  item: {
    type: Object as PropType<InfoWidgetsType>,
    required: true
  }
});
</script>