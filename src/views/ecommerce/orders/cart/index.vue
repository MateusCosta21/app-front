<template>
  <VerticalLayout title="Order Cart">
    <div class="container-xxl">
      <b-row>
        <b-col lg="8">
          <Notification />
          <Products />
        </b-col>
        <b-col lg="4">
          <PromoCode />
          <OrderSummary />
          <div class="main-btn my-4 text-end">
            <router-link :to="{ name: 'product.grid' }" class="btn btn-primary">Continue Shopping</router-link>{{ ' ' }}
            <router-link :to="{ name: 'orders.checkout' }" class="btn btn-success">Buy Now</router-link>
          </div>
        </b-col>
      </b-row>
    </div>
  </VerticalLayout>
</template>
<script setup lang="ts">
import VerticalLayout from "@/layouts/VerticalLayout.vue";

import Notification from "@/views/ecommerce/orders/cart/components/Notification.vue";
import Products from "@/views/ecommerce/orders/cart/components/Products.vue";
import PromoCode from "@/views/ecommerce/orders/cart/components/PromoCode.vue";
import OrderSummary from "@/views/ecommerce/orders/cart/components/OrderSummary.vue";
</script>