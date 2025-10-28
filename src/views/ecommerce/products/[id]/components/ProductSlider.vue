<template>
  <b-col lg="4">
    <b-card no-body>
      <b-card-body>
        <div class="slide">
          <Swiper :modules="modules" :effect="'fade'" :autoplay="{ delay: 2500, disableOnInteraction: false }"
            :thumbs="{ swiper: thumbsSwiper }">
            <SwiperSlide>
              <img :src="product1" alt="" class="img-fluid bg-light rounded">
            </SwiperSlide>
            <SwiperSlide>
              <img :src="product10" alt="" class="img-fluid bg-light rounded">
            </SwiperSlide>
            <SwiperSlide>
              <img :src="product13" alt="" class="img-fluid bg-light rounded">
            </SwiperSlide>
            <SwiperSlide>
              <img :src="product14" alt="" class="img-fluid bg-light rounded">
            </SwiperSlide>
          </Swiper>

          <Swiper :modules="modules" class="m-0 mt-2 d-lg-flex d-none position-static h-100" :loop="false"
            :spaceBetween="10" :slidesPerView="4" watch-slides-progress @swiper="setThumbsSwiper">
            <SwiperSlide>
              <div class="w-auto h-auto rounded bg-light">
                <img :src="product1" class="d-block avatar-xl" alt="swiper-indicator-img">
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div class="w-auto h-auto rounded bg-light">
                <img :src="product10" class="d-block avatar-xl" alt="swiper-indicator-img">
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div class="w-auto h-auto rounded bg-light">
                <img :src="product13" class="d-block avatar-xl" alt="swiper-indicator-img">
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div class="w-auto h-auto rounded bg-light">
                <img :src="product14" class="d-block avatar-xl" alt="swiper-indicator-img">
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
      </b-card-body>
      <b-card-footer class="border-top">
        <b-row class="g-2">
          <b-col lg="5">
            <a href="#!" class="btn btn-primary d-flex align-items-center justify-content-center gap-2 w-100"><i
                class="bx bx-cart fs-18"></i> Add To Cart</a>
          </b-col>
          <b-col lg="5">
            <a href="#!" class="btn btn-light d-flex align-items-center justify-content-center gap-2 w-100">
              <i class="bx bx-shopping-bag fs-18"></i>
              Buy Now
            </a>
          </b-col>
          <b-col lg="2">
            <button type="button"
              class="btn btn-soft-danger d-inline-flex align-items-center justify-content-center fs-20 rounded w-100">
              <Icon icon="solar:heart-broken" />
            </button>
          </b-col>
        </b-row>
      </b-card-footer>
    </b-card>
  </b-col>
</template>
<script setup lang="ts">
import { Icon } from '@iconify/vue';
import { ref } from "vue";

import product1 from "@/assets/images/product/p-1.png";
import product10 from "@/assets/images/product/p-10.png";
import product13 from "@/assets/images/product/p-13.png";
import product14 from "@/assets/images/product/p-14.png";

import { Autoplay, EffectFade, Thumbs } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/vue";

const thumbsSwiper = ref(null);

const setThumbsSwiper = (swiper: any) => {
  thumbsSwiper.value = swiper;
};

const modules = [Autoplay, EffectFade, Thumbs];
</script>

<style scoped>
.swiper-slide-visible {
  opacity: 0.5;
}

.swiper-slide-thumb-active {
  opacity: 1;
}
</style>