<template>
  <VerticalLayout title="WELCOME!">
    <b-container fluid>
      <b-row>
        <b-col xxl="5">
          <b-row>
            <b-col cols="12">
              <b-alert :model-value="true" variant="primary" class="text-truncate mb-3">
                We regret to inform you that our server is currently experiencing technical difficulties.
              </b-alert>
            </b-col>
            <b-col md="6" v-for="(item, idx) in statistics" :key="idx">
              <StatisticsCard :item="item" />
            </b-col>
          </b-row>
        </b-col>
        <b-col xxl="7">
          <b-card no-body>
            <b-card-body>
              <div class="d-flex justify-content-between align-items-center">
                <b-card-title>Performance</b-card-title>
                <div class="hstack gap-1">
                  <b-button size="sm" variant="outline-light">ALL</b-button>
                  <b-button size="sm" variant="outline-light">1M</b-button>
                  <b-button size="sm" variant="outline-light">6M</b-button>
                  <b-button size="sm" variant="outline-light" class=" active">1Y</b-button>
                </div>
              </div>
              <div dir="ltr">
                <ApexChart :chart="performanceChart" />
              </div>
            </b-card-body>
          </b-card>
        </b-col>
      </b-row>
      <b-row>
        <ConversionsChart />
        <SessionsByCountry />
        <TopPages />
      </b-row>
      <RecentOrders />
    </b-container>
  </VerticalLayout>
</template>

<script setup lang="ts">
import VerticalLayout from "@/layouts/VerticalLayout.vue";
import StatisticsCard from "@/views/dashboards/components/StatisticsCard.vue";
import ConversionsChart from "@/views/dashboards/components/ConversionsChart.vue";
import SessionsByCountry from "@/views/dashboards/components/SessionsByCountry.vue";
import TopPages from "@/views/dashboards/components/TopPages.vue";
import RecentOrders from "@/views/dashboards/components/RecentOrders.vue";
import ApexChart from "@/components/ApexChart.vue";
import { performanceChart, statistics } from "@/views/dashboards/data";
</script>