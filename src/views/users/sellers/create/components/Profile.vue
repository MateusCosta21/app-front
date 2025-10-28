<template>
  <b-card no-body>
    <b-card-body>
      <div class="position-relative bg-light p-2 rounded text-center">
        <img :src="zara" alt="" class="avatar-xxl">
        <div class="position-absolute top-0 end-0 m-1">
          <b-dropdown variant="link" toggle-class="arrow-none card-drop p-0 m-0" menu-class="dropdown-menu-end">
              <template #button-content>
                <Icon icon="iconamoon:menu-kebab-vertical-circle-duotone" class="fs-20 align-middle text-muted" />
              </template>
              <b-dropdown-item>Download</b-dropdown-item>
              <b-dropdown-item>Export</b-dropdown-item>
              <b-dropdown-item>Import</b-dropdown-item>
            </b-dropdown>
        </div>
      </div>
      <div class="d-flex flex-wrap justify-content-between my-3">
        <div>
          <h4 class="mb-1">ZARA International<span class="text-muted fs-13 ms-1">(Fashion) </span></h4>
          <div>
            <a href="#!" class="link-primary fs-16 fw-medium">www.zarafashion.co</a>
          </div>
        </div>
        <div>
          <p class="mb-0"><span class="badge bg-light text-dark fs-12 me-1"><i
                class="bx bxs-star align-text-top fs-14 text-warning me-1"></i> 4.5</span>3.5k</p>
        </div>
      </div>
      <div class="">
        <p class="d-flex align-items-center gap-2 mb-1">
          <Icon icon="solar:point-on-map-bold-duotone" class="fs-18 text-primary" />4604 , Philli Lane Kiowa IN 47404
        </p>
        <p class="d-flex align-items-center gap-2 mb-1">
          <Icon icon="solar:letter-bold-duotone" class="fs-18 text-primary" />zarafashionworld@dayrep.com
        </p>
        <p class="d-flex align-items-center gap-2 mb-0">
          <Icon icon="solar:outgoing-call-rounded-bold-duotone" class="fs-20 text-primary" />+243 812-801-9335
        </p>
      </div>
      <div class="d-flex align-items-center justify-content-between mt-3 mb-1">
        <p class="mb-0 fs-15 fw-medium text-dark">Fashion</p>
        <div>
          <p class="mb-0 fs-15 fw-medium text-dark">{{ currency }}200k <span class="ms-1">
              <Icon icon="solar:course-up-outline" class="text-success mb-1" />
            </span></p>
        </div>
      </div>
      <b-progress class="progress-soft progress-md">
        <b-progress-bar variant="danger" :value="80" striped animated />
      </b-progress>
      <div class="p-2 pb-0 mx-n3 mt-2">
        <b-row class="text-center g-2">
          <b-col lg="4" cols="4" class="border-end">
            <h5 class="mb-1">865</h5>
            <p class="text-muted mb-0">Item Stock</p>
          </b-col>
          <b-col lg="4" cols="4" class="border-end">
            <h5 class="mb-1">+4.5k</h5>
            <p class="text-muted mb-0">Sells</p>
          </b-col>
          <b-col lg="4" cols="4">
            <h5 class="mb-1">+2k</h5>
            <p class="text-muted mb-0">Happy Client</p>
          </b-col>
        </b-row>
      </div>
    </b-card-body>
  </b-card>
</template>
<script setup lang="ts">
import { Icon } from "@iconify/vue";
import zara from "@/assets/images/seller/zara.svg";
import { currency } from "@/helpers/constants";
</script>