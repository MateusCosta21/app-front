<template>
  <b-card no-body>
    <b-card-body>
      <div class="d-flex align-items-center justify-content-between">
        <div>
          <b-card-title class="mb-2 d-flex align-items-center gap-2">{{ item.title }}</b-card-title>
          <p class="text-muted fw-medium fs-22 mb-0">
            {{ item.prefix }}{{ item.statistic }}
          </p>
        </div>
        <div>
          <div class="avatar-md bg-primary bg-opacity-10 rounded">
            <div class="avatar-title">
              <Icon :icon="item.icon" class="fs-32 text-primary" />
            </div>
          </div>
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