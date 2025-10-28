<template>
  <VerticalLayout title="Customer Details">
    <div class="container-xxl">
      <b-row>
        <b-col lg="4">
          <Profile />
          <CustomerDetails />
          <LatestInvoice />
        </b-col>
        <b-col lg="8">
          <b-row>
            <b-col lg="4" v-for="(item, idx) in statistics" :key="idx">
              <StatisticsCard :item="item" />
            </b-col>
          </b-row>
          <TransactionHistory />
          <b-row>
            <PointsEarned />
            <b-col lg="6">
              <PaymentArrived />
              <BalanceChart />
            </b-col>
          </b-row>
        </b-col>
      </b-row>
    </div>
  </VerticalLayout>
</template>
<script setup lang="ts">
import VerticalLayout from "@/layouts/VerticalLayout.vue";
import { statistics } from "@/views/users/customers/[id]/components/data";

import Profile from "@/views/users/customers/[id]/components/Profile.vue";
import CustomerDetails from "@/views/users/customers/[id]/components/CustomerDetails.vue";
import LatestInvoice from "@/views/users/customers/[id]/components/LatestInvoice.vue";
import StatisticsCard from "@/views/users/customers/[id]/components/StatisticsCard.vue";
import TransactionHistory from "@/views/users/customers/[id]/components/TransactionHistory.vue";
import PointsEarned from "@/views/users/customers/[id]/components/PointsEarned.vue";
import PaymentArrived from "@/views/users/customers/[id]/components/PaymentArrived.vue";
import BalanceChart from "@/views/users/customers/[id]/components/BalanceChart.vue";
</script>