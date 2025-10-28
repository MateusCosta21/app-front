<template>
  <b-row>
    <b-col lg="6">
      <b-card no-body>
        <b-card-body class="text-center">
          <div class="avatar bg-info d-flex align-items-center justify-content-center rounded mx-auto mb-2">
            <Icon icon="solar:cup-star-bold" class="fs-34 text-white" />
          </div>
          <h3 class="mb-1">+12</h3>
          <p class="mb-0 fw-semibold fs-16">Achievements</p>
        </b-card-body>
      </b-card>
    </b-col>
    <b-col lg="6">
      <b-card no-body>
        <b-card-body class="text-center">
          <div class="avatar bg-info d-flex align-items-center justify-content-center rounded mx-auto mb-2">
            <Icon icon="solar:medal-star-circle-bold-duotone" class="fs-34 text-white" />
          </div>
          <h3 class="mb-1">+24</h3>
          <p class="mb-0 fw-semibold fs-16">Accomplishments</p>
        </b-card-body>
      </b-card>
    </b-col>
  </b-row>
</template>
<script setup lang="ts">
import { Icon } from "@iconify/vue";
</script>