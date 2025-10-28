<template>
  <b-card no-body class="overflow-hidden">
    <b-card-body>
      <p class="mb-2 text-dark fw-semibold fs-15">Reviewed in {{ item.country }} on {{ item.date }}</p>
      <p class="mb-0">"{{ item.text }}"</p>
      <div class="d-flex align-items-center gap-2 mt-2 mb-1">
        <ul class="d-flex text-warning m-0 fs-20 list-unstyled" v-if="item.rating">
          <li v-for="(_star, idx) in Array(Math.floor(item.rating)).fill(0)" :key="idx">
            <i class="bx bxs-star"></i>
          </li>
          <li v-if="!Number.isInteger(item.rating)">
            <i class="bx bxs-star-half"></i>
          </li>
          <li v-for="(_star, idx) in item.rating < 5 && Array(5 - Math.ceil(item.rating)).fill(0)" :key="idx">
            <i class="bx bx-star"></i>
          </li>
        </ul>
        <p class="fw-medium mb-0 text-dark fs-15">{{ item.ratingText }}</p>
      </div>
    </b-card-body>
    <b-card-footer class="bg-primary position-relative mt-3">
      <div class="position-absolute top-0 start-0 translate-middle-y ms-3">
        <img :src="item.avatar" alt="" class="avatar-lg border border-light border-3 rounded-circle">
      </div>
      <div class="position-absolute top-0 end-0 translate-middle-y me-3">
        <img :src="double" alt="" class="avatar-md">
      </div>
      <div class="mt-4">
        <h4 class="text-white mb-1">{{ item.name }}</h4>
        <p class="text-white mb-0">{{ item.position }}</p>
      </div>
    </b-card-footer>
  </b-card>
</template>

<script setup lang="ts">
import type { PropType } from "vue";
import type { ReviewType } from "@/views/other/reviews/components/types";

import double from "@/assets/images/double.png";

defineProps({
  item: {
    type: Object as PropType<ReviewType>,
    required: true
  }
});
</script>