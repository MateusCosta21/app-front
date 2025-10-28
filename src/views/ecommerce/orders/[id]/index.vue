<template>
  <VerticalLayout title="Order Details">
    <div class="container-xxl">
      <b-row>
        <b-col xl="9" lg="8">
          <b-row>
            <b-col lg="12">
              <OrderDetails />
              <Product />
              <OrderTimeline />
              <OrderOverview />
            </b-col>
          </b-row>
        </b-col>
        <b-col xl="3" lg="4">
          <OrderSummary />
          <PaymentInfo />
          <CustomerDetails />
          <DeliveryMap />
        </b-col>
      </b-row>
    </div>
  </VerticalLayout>
</template>
<script setup lang="ts">
import VerticalLayout from "@/layouts/VerticalLayout.vue";
import OrderDetails from "@/views/ecommerce/orders/[id]/components/OrderDetails.vue";
import Product from "@/views/ecommerce/orders/[id]/components/Product.vue";
import OrderTimeline from "@/views/ecommerce/orders/[id]/components/OrderTimeline.vue";
import OrderOverview from "@/views/ecommerce/orders/[id]/components/OrderOverview.vue";
import OrderSummary from "@/views/ecommerce/orders/[id]/components/OrderSummary.vue";
import PaymentInfo from "@/views/ecommerce/orders/[id]/components/PaymentInfo.vue";
import CustomerDetails from "@/views/ecommerce/orders/[id]/components/CustomerDetails.vue";
import DeliveryMap from "@/views/ecommerce/orders/[id]/components/DeliveryMap.vue";
</script>