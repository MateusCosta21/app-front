<template>
  <b-col lg="3">
    <b-card no-body>
      <b-card-header>
        <b-card-title class="d-flex align-items-center gap-1">
          <Icon icon="solar:box-bold-duotone" class="text-primary fs-20" />Categories Settings
        </b-card-title>
      </b-card-header>
      <b-card-body>
        <p>Category Product Count </p>
        <div class="d-flex gap-2 align-items-center mb-3">
          <b-form-radio name="flexRadioDefault" checked> Yes </b-form-radio>
          <b-form-radio name="flexRadioDefault"> No </b-form-radio>
        </div>
        <b-form>
          <div class="mb-1 pb-1">
            <b-form-group label="Default Items Per Page" label-for="items-par-page">
              <b-form-input type="number" id="items-par-page" placeholder="000" />
            </b-form-group>
          </div>
        </b-form>
      </b-card-body>
    </b-card>
  </b-col>
</template>
<script setup lang="ts">
import { Icon } from '@iconify/vue';
</script>