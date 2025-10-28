<template>
  <VerticalLayout title="Create Category">
    <div class="container-xxl">
      <b-row>
        <b-col xl="3" lg="4">
          <b-card no-body>
            <b-card-body>
              <div class="bg-light text-center rounded bg-light">
                <img :src="product1" alt="" class="avatar-xxl">
              </div>
              <div class="mt-3">
                <h4>Fashion Men , Women & Kid's</h4>
                <b-row>
                  <b-col lg="4" cols="4">
                    <p class="mb-1 mt-2">Created By :</p>
                    <h5 class="mb-0">Seller</h5>
                  </b-col>
                  <b-col lg="4" cols="4">
                    <p class="mb-1 mt-2">Stock :</p>
                    <h5 class="mb-0">46233</h5>
                  </b-col>
                  <b-col lg="4" cols="4">
                    <p class="mb-1 mt-2">ID :</p>
                    <h5 class="mb-0">FS16276</h5>
                  </b-col>
                </b-row>
              </div>
            </b-card-body>
            <b-card-footer class="border-top">
              <b-row class="g-2">
                <b-col lg="6">
                  <a href="#!" class="btn btn-outline-secondary w-100">Create Category</a>
                </b-col>
                <b-col lg="6">
                  <a href="#!" class="btn btn-primary w-100">Cancel</a>
                </b-col>
              </b-row>
            </b-card-footer>
          </b-card>
        </b-col>

        <b-col xl="9" lg="8">
          <AddThumbnail />
          <GeneralInfo />
          <MetaOptions />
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
import AddThumbnail from "@/views/ecommerce/category/create/components/AddThumbnail.vue";
import GeneralInfo from "@/views/ecommerce/category/create/components/GeneralInfo.vue";
import MetaOptions from "@/views/ecommerce/category/create/components/MetaOptions.vue";

import product1 from "@/assets/images/product/p-1.png";
</script>