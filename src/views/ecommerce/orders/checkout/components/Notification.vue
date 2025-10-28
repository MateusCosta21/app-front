<template>
  <div data-bs-theme="dark">
    <b-card no-body>
      <b-card-body>
        <div class="d-flex gap-3">
          <div class="rounded-3 bg-light flex-shrink-0 avatar d-flex align-items-center justify-content-center">
            <Icon icon="solar:box-bold-duotone" class="fs-36 text-warning" />
          </div>
          <div>
            <h5 class="text-white fw-medium mb-1">Streaming box shipping information</h5>
            <p class="text-white-50 mb-0">Below your selected items, enter your zip code to calculate the shipping
              charge. We like to make shipping simple and affordable!</p>
          </div>
        </div>
        <div class="d-flex align-items-center gap-3 mt-4">
          <div class="rounded-3 bg-light flex-shrink-0 avatar d-flex align-items-center justify-content-center">
            <Icon icon="solar:wallet-money-bold-duotone" class="fs-36 text-success" />
          </div>
          <div>
            <h5 class="text-white fw-medium mb-1">30 Day money back guarantee</h5>
            <p class="text-white-50 mb-0">Money Return In 30 day In Your Bank Account</p>
          </div>
        </div>
      </b-card-body>
    </b-card>
  </div>
</template>
<script setup lang="ts">
import { Icon } from '@iconify/vue';
</script>