<template>
  <b-col lg="3">
    <b-card no-body>
      <b-card-header>
        <b-card-title class="d-flex align-items-center gap-1">
          <Icon icon="solar:chat-square-check-bold-duotone" class="text-primary fs-20" />Reviews
          Settings
        </b-card-title>
      </b-card-header>
      <b-card-body>
        <p>Allow Reviews </p>
        <div class="d-flex gap-2 align-items-center mb-3">
          <b-form-radio name="flexRadioDefault3" checked> Yes </b-form-radio>
          <b-form-radio name="flexRadioDefault3"> No </b-form-radio>
        </div>
        <p class="mt-3 pt-1">Allow Guest Reviews </p>
        <div class="d-flex gap-2 align-items-center mb-2">
          <b-form-radio name="flexRadioDefault2" checked> Yes </b-form-radio>
          <b-form-radio name="flexRadioDefault2"> No </b-form-radio>
        </div>
      </b-card-body>
    </b-card>
  </b-col>
</template>
<script setup lang="ts">
import { Icon } from '@iconify/vue';
</script>