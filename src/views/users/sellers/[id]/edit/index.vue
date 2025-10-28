<template>
  <VerticalLayout title="Seller Edit">
    <div class="container-xxl">
      <b-row>
        <b-col xl="3" md="6">
          <Profile />
        </b-col>
        <b-col xl="9" lg="8">
          <AddLogo />
          <SellerInfo />
          <ProductInfo />
          <div class="p-3 bg-light mb-3 rounded">
            <b-row class="justify-content-end g-2">
              <b-col lg="2">
                <a href="#!" class="btn btn-outline-secondary w-100">Save Change</a>
              </b-col>
              <b-col lg="2">
                <a href="#!" class="btn btn-primary w-100">Cancel</a>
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

import Profile from "@/views/users/sellers/[id]/edit/components/Profile.vue";
import AddLogo from "@/views/users/sellers/[id]/edit/components/AddLogo.vue";
import SellerInfo from "@/views/users/sellers/[id]/edit/components/SellerInfo.vue";
import ProductInfo from "@/views/users/sellers/[id]/edit/components/ProductInfo.vue";
</script>