<template>
  <VerticalLayout title="Seller Details">
    <div class="container-xxl">
      <SellersDetails />
      <b-row>
        <GainChart />
        <CompanyReviews />
      </b-row>
      <b-row>
        <LatestProduct />
        <b-col lg="4">
          <AccountingRevenue />
          <Widgets />
        </b-col>
      </b-row>
    </div>
  </VerticalLayout>
</template>
<script setup lang="ts">
import VerticalLayout from "@/layouts/VerticalLayout.vue";

import SellersDetails from "@/views/users/sellers/[id]/components/SellersDetails.vue";
import GainChart from "@/views/users/sellers/[id]/components/GainChart.vue";
import CompanyReviews from "@/views/users/sellers/[id]/components/CompanyReviews.vue";
import LatestProduct from "@/views/users/sellers/[id]/components/LatestProduct.vue";
import AccountingRevenue from "@/views/users/sellers/[id]/components/AccountingRevenue.vue";
import Widgets from "@/views/users/sellers/[id]/components/Widgets.vue";
</script>