<template>
  <b-card no-body>
    <img :src="item.image" alt="" class="img-fluid ">
    <b-card-body class="bg-light-subtle rounded-bottom">
      <router-link :to="`/product/${item.id}`" class="text-dark fw-medium fs-16">{{ item.title }}</router-link>
      <div class="my-1">
        <div class="d-flex gap-2 align-items-center">
          <ul class="d-flex text-warning m-0 fs-18 list-unstyled" v-if="item.rating">
            <li v-for="(_star, idx) in Array(Math.floor(item.rating.star)).fill(0)" :key="idx">
              <i class="bx bxs-star"></i>
            </li>
            <li v-if="!Number.isInteger(item.rating.star)">
              <i class="bx bxs-star-half"></i>
            </li>
            <li v-for="(_star, idx) in item.rating.star < 5 && Array(5 - Math.ceil(item.rating.star)).fill(0)" :key="idx">
              <i class="bx bx-star"></i>
            </li>
          </ul>
          <p class="mb-0 fw-medium fs-15 text-dark">{{ item.rating.star }}
            <span class="text-muted fs-13">({{ item.rating.review }} Review)</span>
          </p>
        </div>
      </div>
      <h4 class="fw-semibold text-dark mt-2 d-flex align-items-center gap-2">
        <span class="text-muted text-decoration-line-through">
          {{ currency }}{{ (item.price / (1 - (item.discount / 100))).toFixed() }}</span>
        {{ currency }}{{ item.price }}
        <small class="text-muted">
          ({{ item.discount }}% Off)
        </small>
      </h4>
      <div class="mt-3">
        <div class="d-flex gap-2">
          <b-dropdown variant="soft-primary" toggle-class="border border-primary-subtle" no-caret>
            <template #button-content>
              <i class='bx bx-dots-horizontal-rounded'></i>
            </template>
            <b-dropdown-item>Edit</b-dropdown-item>
            <b-dropdown-item>Overview</b-dropdown-item>
            <b-dropdown-item>Delete</b-dropdown-item>
          </b-dropdown>
          <router-link :to="{ name: 'orders.cart' }"
            class="btn btn-outline-dark border border-secondary-subtle d-flex align-items-center justify-content-center gap-1 w-100">
            <i class='bx bx-cart align-middle'></i> Add To Cart
          </router-link>
        </div>
      </div>
    </b-card-body>
    <span class="position-absolute top-0 end-0 p-3">
      <button type="button"
        class="btn btn-soft-danger avatar-sm d-inline-flex align-items-center justify-content-center fs-20 rounded-circle p-1">
        <Icon icon="solar:heart-angle-bold-duotone" v-if="item.bookmark" />
        <Icon icon="solar:heart-broken" v-else />
      </button>
    </span>
  </b-card>
</template>
<script setup lang="ts">
import { Icon } from '@iconify/vue';
import type { PropType } from 'vue';
import type { ProductType } from '@/types';
import { currency } from "@/helpers/constants";

defineProps({
  item: {
    type: Object as PropType<ProductType>,
    required: true
  }
});
</script>