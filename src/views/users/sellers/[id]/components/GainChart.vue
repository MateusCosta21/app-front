<template>
  <b-col lg="9">
    <b-card no-body>
      <b-card-body>
        <div class="d-flex align-items-center justify-content-between mb-3">
          <div>
            <h3 class="d-flex align-items-center gap-2">{{currency}}5,563.786 
              <span class="badge text-success bg-success-subtle px-2 py-1 fs-12">
                <i class="bx bx-up-arrow-alt"></i>4.53%
              </span>
            </h3>
            <p class="mb-0 text-muted">Gained <span class="text-success">{{currency}}378.56</span> This Month !</p>
          </div>
          <div class="avatar-md bg-light bg-opacity-50 rounded">
            <div class="avatar-title">
              <Icon icon="solar:chart-2-bold-duotone" class="fs-32 text-primary" />
            </div>
          </div>
        </div>
        <ApexChart class="apex-charts" id="sales_analytic_seller" :chart="gainChart" />
      </b-card-body>
    </b-card>
  </b-col>
</template>
<script setup lang="ts">
import { Icon } from "@iconify/vue";
import { currency } from "@/helpers/constants";
import { gainChart } from "@/views/users/sellers/[id]/components/data";
</script>