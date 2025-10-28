<template>
  <b-card no-body>
    <b-card-body class="border-light">
      <a href="#" class="btn-link d-flex align-items-center text-dark bg-light p-2 rounded fw-medium fs-16 mb-0" v-b-toggle.categories>
        Categories <i class='bx bx-chevron-down ms-auto fs-20'></i>
      </a>
      <b-collapse id="categories" visible>
        <div class="categories-list d-flex flex-column gap-2 mt-2">
          <b-form-checkbox id="all-categories" checked> All Categories </b-form-checkbox>
          <b-form-checkbox id="fashion-categories"> Fashion Men , Women & Kid's </b-form-checkbox>
          <b-form-checkbox id="sunglass-categories"> Eye Ware & Sunglass </b-form-checkbox>
          <b-form-checkbox id="watches-categories"> Watches </b-form-checkbox>
          <b-form-checkbox id="electronics-categories"> Electronics Items </b-form-checkbox>
          <b-form-checkbox id="furniture-categories"> Furniture </b-form-checkbox>
          <b-form-checkbox id="headphones-categories"> Headphones </b-form-checkbox>
          <b-form-checkbox id="beauty-categories"> Beauty & Health </b-form-checkbox>
          <b-form-checkbox id="shoes-categories"> Foot Ware </b-form-checkbox>
        </div>
      </b-collapse>

      <div class="mt-4">
        <a href="#" class="btn-link d-flex align-items-center text-dark bg-light p-2 rounded fw-medium fs-16 mb-0" v-b-toggle.price>
          Product Price <i class='bx bx-chevron-down ms-auto fs-20'></i>
        </a>
        <b-collapse id="price" visible>
          <div class="categories-list d-flex flex-column gap-2 mt-2">
            <b-form-checkbox id="all-price"> All Price </b-form-checkbox>
            <b-form-checkbox id="price-1"> Below {{ currency }}200 (145) </b-form-checkbox>
            <b-form-checkbox id="price-2"> {{ currency }}200 - {{ currency }}500 (1,885) </b-form-checkbox>
            <b-form-checkbox id="price-3"> {{ currency }}500 - {{ currency }}800 (2,276) </b-form-checkbox>
            <b-form-checkbox id="price-4"> {{ currency }}800 - {{ currency }}1000 (12,676) </b-form-checkbox>
            <b-form-checkbox id="price-5"> {{ currency }}1000 - {{ currency }}1100 (13,123) </b-form-checkbox>
            <h5 class="text-dark fw-medium mt-3">Custom Price Range :</h5>
            <div id="product-price-range" class=""></div>
            <!-- <div id="product-price-range" [data-slider-size="md" ] class=""></div> -->
            <div class="formCost d-flex gap-2 align-items-center mt-2">
              <input class="form-control form-control-sm text-center" type="text" id="minCost" value="0">
              <span class="fw-semibold text-muted">to</span>
              <input class="form-control form-control-sm text-center" type="text" id="maxCost" value="1000">
            </div>
          </div>
        </b-collapse>
      </div>
      <div class="mt-4">
        <a href="#" class="btn-link d-flex align-items-center text-dark bg-light p-2 rounded fw-medium fs-16 mb-0" v-b-toggle.gender>
          Gender <i class='bx bx-chevron-down ms-auto fs-20'></i>
        </a>
        <b-collapse id="gender" visible>
          <div class="categories-list d-flex flex-column gap-2 mt-2">
            <b-form-checkbox id="men"> Men (1,834) </b-form-checkbox>
            <b-form-checkbox id="women"> Women (2,890) </b-form-checkbox>
            <b-form-checkbox id="kids"> Kid's (1,231) </b-form-checkbox>
          </div>
        </b-collapse>
      </div>
      <div class="mt-4">
        <a href="#" class="btn-link d-flex align-items-center text-dark bg-light p-2 rounded fw-medium fs-16 mb-0" v-b-toggle.size>
          Size & Fit <i class='bx bx-chevron-down ms-auto fs-20'></i>
        </a>
        <b-collapse id="size" visible>
          <p class="text-muted mt-1">"For better results, select gender and category"</p>
          <div class="categories-list d-flex flex-column gap-2 mt-2">
            <b-form-checkbox id="size-s"> S (1,437) </b-form-checkbox>
            <b-form-checkbox id="size-m"> M (2,675) </b-form-checkbox>
            <b-form-checkbox id="size-l"> L (4,870) </b-form-checkbox>
            <b-form-checkbox id="size-xl"> XL (7,543) </b-form-checkbox>
            <b-form-checkbox id="size-xxl"> XXL (1,099) </b-form-checkbox>
            <a href="#!" class="text-dark fw-medium">More</a>
          </div>
        </b-collapse>
      </div>
      <div class="mt-3">
        <a href="#" class="btn-link d-flex align-items-center text-dark bg-light p-2 rounded fw-medium fs-16 mb-0" v-b-toggle.rating>
          Rating <i class='bx bx-chevron-down ms-auto fs-20'></i>
        </a>
        <b-collapse id="rating" visible>
          <div class="categories-list d-flex flex-column gap-2 mt-2">
            <b-form-radio id="rate-1"> 1 <i class="bx bxs-star text-warning"></i> & Above (437) </b-form-radio>
            <b-form-radio id="rate-2"> 2 <i class="bx bxs-star text-warning"></i> & Above (657) </b-form-radio>
            <b-form-radio id="rate-3"> 3 <i class="bx bxs-star text-warning"></i> & Above (1,897) </b-form-radio>
            <b-form-radio id="rate-4"> 4 <i class="bx bxs-star text-warning"></i> & Above (3,571) </b-form-radio>
          </div>
        </b-collapse>
      </div>
    </b-card-body>
    <b-card-footer>
      <a href="#!" class="btn btn-primary w-100">Apply</a>
    </b-card-footer>
  </b-card>
</template>
<script setup lang="ts">
import { onMounted } from 'vue';
import noUiSlider from 'nouislider';
import { currency } from "@/helpers/constants";

onMounted(() => {
  const multiElementSlider = document.getElementById('product-price-range');
  if (multiElementSlider)
    noUiSlider.create(multiElementSlider, {
      start: [150, 500],
      connect: true,
      range: {
        min: 0,
        max: 1500
      }
    });
});
</script>