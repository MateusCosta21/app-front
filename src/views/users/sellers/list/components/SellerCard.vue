<template>
  <b-card no-body>
    <b-card-body>
      <div class="position-relative bg-light p-2 rounded text-center">
        <img :src="item.image" alt="" class="avatar-xxl">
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
          <h4 class="mb-1">{{ item.company }}<span class="text-muted fs-13 ms-1">({{ item.category }}) </span></h4>
          <div>
            <a href="#!" class="link-primary fs-16 fw-medium">{{ item.website }}</a>
          </div>
        </div>
        <div>
          <p class="mb-0">
            <span class="badge bg-light text-dark fs-12 me-1">
              <i class="bx bxs-star align-text-top fs-14 text-warning me-1"></i>
              {{ item.rating }}
            </span>
            {{ item.reviews }}k
          </p>
        </div>
      </div>
      <div class="">
        <p class="d-flex align-items-center gap-2 mb-1">
          <Icon icon="solar:point-on-map-bold-duotone" class="fs-18 text-primary" />{{ item.address }}
        </p>
        <p class="d-flex align-items-center gap-2 mb-1">
          <Icon icon="solar:letter-bold-duotone" class="fs-18 text-primary" />{{ item.email }}
        </p>
        <p class="d-flex align-items-center gap-2 mb-0">
          <Icon icon="solar:outgoing-call-rounded-bold-duotone" class="fs-20 text-primary" />{{ item.phone }}
        </p>
      </div>
      <div class="d-flex align-items-center justify-content-between mt-3 mb-1">
        <p class="mb-0 fs-15 fw-medium text-dark">{{ item.subCategory }}</p>
        <div>
          <p class="mb-0 fs-15 fw-medium text-dark">{{ currency }}{{ item.revenue }} k <span class="ms-1">
              <Icon icon="solar:course-up-outline" class="text-success" />
            </span></p>
        </div>
      </div>
      <b-progress class="progress-soft progress-md">
        <b-progress-bar variant="danger" :value="item.progress" />
      </b-progress>
      <div class="p-2 pb-0 mx-n3 mt-2">
        <b-row class="text-center g-2">
          <b-col lg="4" cols="4" class="border-end">
            <h5 class="mb-1">{{ item.stock }}</h5>
            <p class="text-muted mb-0">Item Stock</p>
          </b-col>
          <b-col lg="4" cols="4" class="border-end">
            <h5 class="mb-1">+{{ item.sells }}k</h5>
            <p class="text-muted mb-0">Sells</p>
          </b-col>
          <b-col lg="4" cols="4">
            <h5 class="mb-1">+{{ item.clients }}k</h5>
            <p class="text-muted mb-0">Happy Client</p>
          </b-col>
        </b-row>
      </div>
    </b-card-body>
    <b-card-footer class="border-top gap-1 hstack">
      <a href="#!" class="btn btn-primary w-100">View Profile</a>
      <a href="#!" class="btn btn-light w-100">Edit Profile</a>
      <a href="#!"
        class="btn btn-soft-danger d-inline-flex align-items-center justify-content-center rounded-circle avatar-sm"><i
          class="bx bx-heart fs-4 align-middle"></i></a>
    </b-card-footer>
  </b-card>
</template>

<script setup lang="ts">
import type { PropType } from "vue";
import type { SellerType } from "@/views/users/sellers/list/components/types";
import { Icon } from "@iconify/vue";
import { currency } from "@/helpers/constants";

defineProps({
  item: {
    type: Object as PropType<SellerType>,
    required: true
  }
});
</script>