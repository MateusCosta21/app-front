<template>
  <b-row>
    <b-col lg="12">
      <b-card no-body>
        <b-card-body>
          <b-row class="g-3">
            <b-col lg="2" class="text-lg-center">
              <div class="bg-body d-flex align-items-center justify-content-center rounded py-4">
                <img :src="zara" alt="" class="avatar-xxl flex-shrink-0">
              </div>
              <div class="mt-3">
                <a href="#!" class="btn btn-primary w-100">View Stock Detail</a>
              </div>
            </b-col>
            <b-col lg="3" class="border-end">
              <div class="">
                <h4 class="mb-1"> ZARA International</h4>
                <p class="mb-1">(Most Selling Fashion Brand)</p>
                <a href="#!" class="link-primary fs-16 fw-medium">www.larkon.co</a>
                <div class="d-flex align-items-center justify-content-start gap-2 mt-2 mb-1">
                  <ul class="d-flex text-warning m-0 fs-20 list-unstyled">
                    <li>
                      <i class="bx bxs-star"></i>
                    </li>
                    <li>
                      <i class="bx bxs-star"></i>
                    </li>
                    <li>
                      <i class="bx bxs-star"></i>
                    </li>
                    <li>
                      <i class="bx bxs-star"></i>
                    </li>
                    <li>
                      <i class="bx bxs-star-half"></i>
                    </li>
                  </ul>
                  <p class="fw-medium mb-0 text-dark fs-15">4.5/5 <span class="fs-13">(+23.3K Review)</span></p>
                </div>
                <div class="mt-2">
                  <div class="d-flex align-items-center gap-2 mb-2">
                    <div class="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                      <Icon icon="solar:point-on-map-bold-duotone" class="fs-20 text-primary" />
                    </div>
                    <p class="mb-0 fs-15">4604 , Philli Lane Kiowa IN 47404</p>
                  </div>
                  <div class="d-flex align-items-center gap-2 mb-2">
                    <div class="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                      <Icon icon="solar:letter-bold-duotone" class="fs-20 text-primary" />
                    </div>
                    <p class="mb-0 fs-15">zarafashionworld@dayrep.com</p>
                  </div>
                  <div class="d-flex align-items-center gap-2">
                    <div class="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                      <Icon icon="solar:outgoing-call-rounded-bold-duotone" class="fs-20 text-primary" />
                    </div>
                    <p class="mb-0 fs-15">+243 812-801-9335</p>
                  </div>
                </div>
              </div>
            </b-col>
            <b-col lg="7">
              <div class="ps-lg-4">
                <b-card-title>Profit by Product Category</b-card-title>
                <template v-for="(item, idx) in products" :key="idx">
                  <div class="d-flex align-items-center justify-content-between mt-3 mb-1">
                    <p class="mb-0 fs-15 fw-medium text-dark">{{ item.title }}</p>
                    <div>
                      <p class="mb-0 fs-15 fw-medium text-dark">{{currency}}{{ Math.abs(item.growth) }}k <span class="ms-1">
                          <Icon :icon="item.growth > 0 ? 'solar:course-up-outline' : 'solar:course-down-outline'" :class="item.growth > 0 ? 'text-success' : 'text-danger'" />
                        </span></p>
                    </div>
                  </div>
                  <b-progress class="progress-soft progress-md">
                    <b-progress-bar :value="item.value" :variant="item.variant" striped animated />
                  </b-progress>
                </template>
              </div>
            </b-col>
          </b-row>
          <hr class="my-4">
          <b-card-title class="mb-2">Social Media :</b-card-title>
          <ul class="list-inline d-flex gap-1 mb-0 mt-3  align-items-center">
            <li class="list-inline-item">
              <a href="javascript: void(0);"
                class="btn btn-soft-primary avatar-sm d-flex align-items-center justify-content-center fs-20">
                <i class="bx bxl-facebook"></i>
              </a>
            </li>

            <li class="list-inline-item">
              <a href="javascript: void(0);" class="btn btn-soft-danger avatar-sm d-flex align-items-center justify-content-center fs-20">
                <i class="bx bxl-instagram"></i>
              </a>
            </li>

            <li class="list-inline-item">
              <a href="javascript: void(0);" class="btn btn-soft-info avatar-sm d-flex align-items-center justify-content-center  fs-20">
                <i class="bx bxl-twitter"></i>
              </a>
            </li>
            <li class="list-inline-item">
              <a href="javascript: void(0);" class="btn btn-soft-success avatar-sm d-flex align-items-center justify-content-center fs-20">
                <i class="bx bxl-whatsapp"></i>
              </a>
            </li>
            <li class="list-inline-item">
              <a href="javascript: void(0);" class="btn btn-soft-warning avatar-sm d-flex align-items-center justify-content-center fs-20">
                <i class="bx bx-envelope"></i>
              </a>
            </li>
          </ul>
          <b-card-title class="mt-3 mb-2">Our Story :</b-card-title>
          <p>At ZARA, we believe that fashion is more than just clothing—it's an expression of individuality and a
            celebration of diversity. Founded in 2003, our journey began with a simple yet powerful vision: to create
            high-quality, stylish, and comfortable apparel that resonates with people from all walks of life.</p>

          <b-card-title class="my-2">Our Mission :</b-card-title>
          <p>Our mission is to redefine fashion by merging timeless elegance with contemporary design. We strive to
            offer clothing that not only looks good but also feels good, making everyday wear an enjoyable experience.
            At the heart of our brand is a commitment to quality, sustainability, and customer satisfaction.</p>

          <b-row class="text-center g-2 mt-2">
            <b-col lg="3" cols="4" v-for="(item, idx) in widgets" :key="idx">
              <WidgetCard :item="item" />
            </b-col>
          </b-row>
        </b-card-body>
      </b-card>
    </b-col>
  </b-row>
</template>
<script setup lang="ts">
import { Icon } from "@iconify/vue";
import { currency } from "@/helpers/constants";
import { widgets } from "@/views/users/sellers/[id]/components/data";
import WidgetCard from "@/views/users/sellers/[id]/components/WidgetCard.vue";
import zara from "@/assets/images/seller/zara.svg"

const products = [
  { title: `Man's Wares`, value: 70, growth: 123, variant: 'primary' },
  { title: `Woman's Wares`, value: 90, growth: 233, variant: 'success' },
  { title: `Kid's Wares`, value: 60, growth: 110, variant: 'warning' },
  { title: `Foot Wares`, value: 40, growth: -51, variant: 'info' },
];
</script>