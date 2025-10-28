<template>
  <VerticalLayout title="Sellers List">
    <div class="container-xxl">
      <b-row>
        <b-col xl="3" md="6" v-for="(item, idx) in sellers" :key="idx">
          <SellerCard :item="item" />
        </b-col>
      </b-row>
    </div>
  </VerticalLayout>
</template>
<script setup lang="ts">
import VerticalLayout from "@/layouts/VerticalLayout.vue";
import { sellers } from "@/views/users/sellers/list/components/data";
import SellerCard from "@/views/users/sellers/list/components/SellerCard.vue";
</script>