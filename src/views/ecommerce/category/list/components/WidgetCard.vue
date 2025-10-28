<template>
  <b-card no-body>
    <b-card-body class="text-center">
      <div :class="`rounded bg-${item.background}-subtle d-flex align-items-center justify-content-center mx-auto`">
        <img :src="item.img" alt="" class="avatar-xl">
      </div>
      <h4 class="mt-3 mb-0">{{ item.title }}</h4>
    </b-card-body>
  </b-card>
</template>

<script setup lang="ts">
import type { PropType } from "vue";
import type { WidgetsDataType } from '@/views/ecommerce/category/list/components/types';

defineProps({
  item: {
    type: Object as PropType<WidgetsDataType>,
    required: true
  }
});
</script>