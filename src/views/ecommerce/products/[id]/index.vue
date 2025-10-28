<template>
  <VerticalLayout title="Product Details">
    <div class="container-xxl">
    <b-row>
      <ProductSlider />
      <ProductInfo />
    </b-row>
    <Widgets />
    <b-row>
      <ItemsDetails />
      <TopReview />
    </b-row>
    </div>
  </VerticalLayout>
</template>
<script setup lang="ts">
import VerticalLayout from "@/layouts/VerticalLayout.vue";
import ProductSlider from "@/views/ecommerce/products/[id]/components/ProductSlider.vue";
import ProductInfo from "@/views/ecommerce/products/[id]/components/ProductInfo.vue";
import Widgets from "@/views/ecommerce/products/[id]/components/Widgets.vue";
import ItemsDetails from "@/views/ecommerce/products/[id]/components/ItemsDetails.vue";
import TopReview from "@/views/ecommerce/products/[id]/components/TopReview.vue";
</script>