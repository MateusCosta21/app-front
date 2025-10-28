<template>
  <b-card no-body class="bg-light-subtle">
    <b-card-body>
      <b-row class="g-3 g-lg-0">
        <b-col lg="3" class="border-end">
          <div class="d-flex align-items-center gap-3 justify-content-between px-3">
            <div>
              <p class="text-dark fw-medium fs-16 mb-1">Vender</p>
              <p class="mb-0">Catpiller</p>
            </div>
            <div class="avatar bg-light d-flex align-items-center justify-content-center rounded">
              <Icon icon="solar:shop-2-bold-duotone" class="fs-35 text-primary" />
            </div>
          </div>
        </b-col>
        <b-col lg="3" class="border-end">
          <div class="d-flex align-items-center gap-3 justify-content-between px-3">
            <div>
              <p class="text-dark fw-medium fs-16 mb-1">Date</p>
              <p class="mb-0">April 23 , 2024</p>
            </div>
            <div class="avatar bg-light d-flex align-items-center justify-content-center rounded">
              <Icon icon="solar:calendar-date-bold-duotone" class="fs-35 text-primary" />
            </div>
          </div>
        </b-col>
        <b-col lg="3" class="border-end">
          <div class="d-flex align-items-center gap-3 justify-content-between px-3">
            <div>
              <p class="text-dark fw-medium fs-16 mb-1">Paid By</p>
              <p class="mb-0">Gaston Lapierre</p>
            </div>
            <div class="avatar bg-light d-flex align-items-center justify-content-center rounded">
              <Icon icon="solar:user-circle-bold-duotone" class="fs-35 text-primary" />
            </div>
          </div>
        </b-col>
        <b-col lg="3">
          <div class="d-flex align-items-center gap-3 justify-content-between px-3">
            <div>
              <p class="text-dark fw-medium fs-16 mb-1">Reference #IMEMO</p>
              <p class="mb-0">#0758267/90</p>
            </div>
            <div class="avatar bg-light d-flex align-items-center justify-content-center rounded">
              <Icon icon="solar:clipboard-text-bold-duotone" class="fs-35 text-primary" />
            </div>
          </div>
        </b-col>
      </b-row>
    </b-card-body>
  </b-card>
</template>
<script setup lang="ts">
import { Icon } from '@iconify/vue';
</script>