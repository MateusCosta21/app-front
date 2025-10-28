<template>
  <VerticalLayout title="Reviews List">
    <div class="container-xxl">
      <b-row>
        <b-col xl="3" md="6" v-for="(item, idx) in reviews" :key="idx">
          <ReviewCard :item="item" />
        </b-col>
      </b-row>
    </div>
  </VerticalLayout>
</template>

<script setup lang="ts">
import VerticalLayout from "@/layouts/VerticalLayout.vue";
import ReviewCard from "@/views/other/reviews/components/ReviewCard.vue";
import { reviews } from "@/views/other/reviews/components/data";
</script>