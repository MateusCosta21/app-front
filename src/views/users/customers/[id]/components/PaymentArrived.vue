<template>
  <b-card no-body>
    <b-card-body>
      <div class="d-flex gap-3">
        <div class="avatar bg-light d-flex align-items-center justify-content-center rounded-circle">
          <i class="bx bx-down-arrow-alt fs-30"></i>
        </div>
        <div class="d-block">
          <h4 class="text-dark fw-medium mb-1">Payment Arrived</h4>
          <p class="mb-0 text-muted">23 min ago</p>
        </div>
        <div class="ms-auto">
          <h4 class="text-dark fw-medium mb-1">{{currency}} 1,340</h4>
        </div>
      </div>
    </b-card-body>
  </b-card>
</template>
<script setup lang="ts">
import { currency } from "@/helpers/constants";
</script>