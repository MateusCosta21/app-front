<template>
  <VerticalLayout title="Product Grid">
    <div class="container-xxl">
    <b-row>
      <b-col lg="3">
        <SearchCard />
        <Filters />
      </b-col>
      <b-col lg="9">
        <SettingCard />
        <b-row>
          <b-col md="6" xl="3" v-for="(item, idx) in productData" :key="idx">
            <ProductCard :item="item" />
          </b-col>
        </b-row>

        <div class="py-3 border-top">
          <nav aria-label="Page navigation example">
            <ul class="pagination justify-content-end mb-0">
              <li class="page-item"><a class="page-link" href="javascript:void(0);">Previous</a></li>
              <li class="page-item active"><a class="page-link" href="javascript:void(0);">1</a></li>
              <li class="page-item"><a class="page-link" href="javascript:void(0);">2</a></li>
              <li class="page-item"><a class="page-link" href="javascript:void(0);">3</a></li>
              <li class="page-item"><a class="page-link" href="javascript:void(0);">Next</a></li>
            </ul>
          </nav>
        </div>

      </b-col>
    </b-row>
    </div>
  </VerticalLayout>
</template>
<script setup lang="ts">
import VerticalLayout from "@/layouts/VerticalLayout.vue";
import SettingCard from "@/views/ecommerce/products/grid/components/SettingCard.vue";
import SearchCard from "@/views/ecommerce/products/grid/components/SearchCard.vue";
import ProductCard from "@/views/ecommerce/products/grid/components/ProductCard.vue";
import Filters from "@/views/ecommerce/products/grid/components/Filters.vue";
import { productData } from "@/views/ecommerce/products/grid/components/data";
</script>