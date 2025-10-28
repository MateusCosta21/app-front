<template>
  <VerticalLayout title="Product Edit">
    <div class="container-xxl">
    <b-row>
      <b-col xl="3" lg="4">
        <ProductDetails />
      </b-col>
      <b-col xl="9" lg="8">
        <AddProductPhoto />
        <ProductInfo />
        <PricingDetails />
        <div class="p-3 bg-light mb-3 rounded">
          <b-row class="justify-content-end g-2">
            <b-col lg="2">
              <a href="#!" class="btn btn-outline-secondary w-100">Reset</a>
            </b-col>
            <b-col lg="2">
              <a href="#!" class="btn btn-primary w-100">Save</a>
            </b-col>
          </b-row>
        </div>
      </b-col>
    </b-row>
    </div>
  </VerticalLayout>
</template>
<script setup lang="ts">
import VerticalLayout from "@/layouts/VerticalLayout.vue";
import ProductDetails from "@/views/ecommerce/products/[id]/edit/components/ProductDetails.vue";
import AddProductPhoto from "@/views/ecommerce/products/[id]/edit/components/AddProductPhoto.vue";
import ProductInfo from "@/views/ecommerce/products/[id]/edit/components/ProductInfo.vue";
import PricingDetails from "@/views/ecommerce/products/[id]/edit/components/PricingDetails.vue";
</script>