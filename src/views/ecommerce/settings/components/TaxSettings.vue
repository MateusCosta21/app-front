<template>
  <b-col lg="3">
    <b-card no-body>
      <b-card-header>
        <b-card-title class="d-flex align-items-center gap-1">
          <Icon icon="solar:ticket-sale-bold-duotone" class="text-primary fs-20" />Tax Settings
        </b-card-title>
      </b-card-header>
      <b-card-body>
        <p>Prices with Tax</p>
        <div class="d-flex gap-2 align-items-center mb-3">
          <b-form-radio name="flexRadioDefault4" checked> Yes </b-form-radio>
          <b-form-radio name="flexRadioDefault4"> No </b-form-radio>
        </div>
        <b-form>
          <div class="mb-1 pb-1">
            <b-form-group label="Default Tax Rate" label-for="items-tax">
              <b-form-input type="text" id="items-tax" placeholder="000" model-value="18%" />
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