<template>
  <VerticalLayout title="Coupons Add">
    <div class="container-xxl">
      <b-row>
        <b-col lg="5">
          <CouponStatus />
          <DateSchedule />
        </b-col>
        <CouponInfo />
      </b-row>
    </div>
  </VerticalLayout>
</template>

<script setup lang="ts">
import VerticalLayout from "@/layouts/VerticalLayout.vue";
import CouponStatus from "@/views/other/coupons/add/components/CouponStatus.vue";
import DateSchedule from "@/views/other/coupons/add/components/DateSchedule.vue";
import CouponInfo from "@/views/other/coupons/add/components/CouponInfo.vue";
</script>