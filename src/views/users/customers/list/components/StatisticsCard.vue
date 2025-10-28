<template>
  <b-card no-body>
    <b-card-body>
      <div class="d-flex align-items-center gap-2 mb-3">
        <div class="avatar-md bg-primary bg-opacity-10 rounded">
          <div class="avatar-title">
            <Icon :icon="item.icon" class="fs-32 text-primary" />
          </div>
        </div>
        <div>
          <h4 class="mb-0">{{ item.title }}</h4>
        </div>
      </div>
      <div class="d-flex align-items-center justify-content-between">
        <p class="text-muted fw-medium fs-22 mb-0">{{ item.prefix }}{{ item.statistic }}{{ item.suffix }}</p>
        <div v-if="item.growth">
          <span class="badge fs-12"
            :class="item.growth > 0 ? 'bg-success-subtle text-success' : 'bg-danger-subtle text-danger'">
            <i class="bx" :class="item.growth > 0 ? 'bx-up-arrow-alt' : 'bx-down-arrow-alt'"></i>
            {{ Math.abs(item.growth) }}%
          </span>
        </div>
      </div>
    </b-card-body>
  </b-card>
</template>

<script setup lang="ts">
import type { PropType } from "vue";
import type { StatisticCardType } from "@/types";
import { Icon } from "@iconify/vue";

defineProps({
  item: {
    type: Object as PropType<StatisticCardType>,
    required: true
  }
});
</script>