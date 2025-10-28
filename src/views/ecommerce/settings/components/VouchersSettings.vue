<template>
  <b-col lg="3">
    <b-card no-body>
      <b-card-header>
        <b-card-title class="d-flex align-items-center gap-1">
          <Icon icon="solar:ticket-bold-duotone" class="text-primary fs-20" />Vouchers Settings
        </b-card-title>
      </b-card-header>
      <b-card-body>
        <b-form>
          <b-form-group label="Minimum Vouchers" label-for="min-vouchers" class="mb-3">
            <b-form-input type="number" id="min-vouchers" placeholder="000" model-value="1" />
          </b-form-group>
        </b-form>
        <b-form>
          <b-form-group label="Maximum Vouchers" label-for="mex-vouchers">
            <b-form-input type="number" id="mex-vouchers" placeholder="000" model-value="12" />
          </b-form-group>
        </b-form>
      </b-card-body>
    </b-card>
  </b-col>
</template>
<script setup lang="ts">
import { Icon } from '@iconify/vue';
</script>