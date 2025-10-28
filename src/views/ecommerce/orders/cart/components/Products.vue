<template>
  <b-card no-body class="cart-detail">
    <b-card-body>
      <b-row class="gy-3">
        <div class="col-sm-auto">
          <div class="rounded bg-light avatar-lg d-flex align-items-center justify-content-center">
            <img :src="product1" alt="" class="avatar-lg">
          </div>
        </div>
        <div class="col-sm">
          <div class="ms-lg-3">
            <a href="#!" class="fw-medium text-dark fs-18">Men Black Slim Fit T-shirt</a>
            <div class="d-flex align-items-center gap-3 mt-2">
              <p class="text-dark fw-medium">Color : <span class="text-muted"> Dark </span></p>
              <p class="text-dark fw-medium">Size : <span class="text-muted"> M </span></p>
            </div>
            <div class="quantity mt-2">
              <div class="input-step border bg-body-secondary p-1 rounded d-inline-flex overflow-visible">
                <button type="button" class="minus bg-light text-dark border-0 rounded-1 fs-20 lh-1 h-100" @click="quantity && quantity--">-</button>
                <input type="number" class="text-dark text-center border-0 bg-body-secondary rounded h-100" :value="quantity" min="0" max="100" readonly>
                <button type="button" class="plus bg-light text-dark border-0 rounded-1 fs-20 lh-1 h-100" @click="quantity++">+</button>
              </div>
            </div>
          </div>
        </div>
        <div class="col-sm-auto">
          <div class="text-lg-end">
            <p class="fw-medium mb-0">Items Price</p>
            <p class="mt-2 mb-0 fw-semibold fs-17">{{ currency }}80.00 <span class="fw-normal fs-14">/ {{ currency
                }}3.00
                Tex</span></p>
          </div>
        </div>
      </b-row>
    </b-card-body>
    <b-card-footer class="bg-light-subtle">
      <b-row class="g-3">
        <div class="col-sm">
          <div class="d-flex gap-3">
            <a href="#!" class="text-dark fs-14 d-flex align-items-center gap-1">
              <Icon icon="solar:trash-bin-minimalistic-bold-duotone" class="fs-18" /> Remove
            </a>
            <a href="#!" class="text-dark fs-14 d-flex align-items-center gap-1 ms-3">
              <Icon icon="solar:heart-bold-duotone" class="fs-18" />Add Wishlist
            </a>
          </div>
        </div>
        <div class="col-sm-auto">
          <p class="text-dark fw-medium mb-0">Total : <span class="text-muted">{{ currency }}83.00</span></p>
        </div>
      </b-row>
    </b-card-footer>
  </b-card>
  <b-card no-body class="cart-detail">
    <b-card-body>
      <b-row class="gy-3">
        <div class="col-sm-auto">
          <div class="rounded bg-light avatar-lg d-flex align-items-center justify-content-center">
            <img :src="product5" alt="" class="avatar-lg">
          </div>
        </div>
        <div class="col-sm">
          <div class="ms-lg-3">
            <a href="#!" class="fw-medium text-dark fs-18">Dark Green Cargo Pent</a>
            <div class="d-flex align-items-center gap-3 mt-2">
              <p class="text-dark fw-medium">Color : <span class="text-muted"> Dark Green</span></p>
              <p class="text-dark fw-medium">Size : <span class="text-muted"> M </span></p>
            </div>
            <div class="quantity mt-2">
              <div class="input-step border bg-body-secondary p-1 rounded d-inline-flex overflow-visible">
                <button type="button" class="minus bg-light text-dark border-0 rounded-1 fs-20 lh-1 h-100" @click="quantity1 && quantity1--">-</button>
                <input type="number" class="text-dark text-center border-0 bg-body-secondary rounded h-100" :value="quantity1" min="0" max="100" readonly>
                <button type="button" class="plus bg-light text-dark border-0 rounded-1 fs-20 lh-1 h-100" @click="quantity1++">+</button>
              </div>
            </div>
          </div>
        </div>
        <div class="col-sm-auto">
          <div class="text-lg-end">
            <p class="fw-medium mb-0">Items Price</p>
            <p class="mt-2 mb-0 fw-semibold fs-17">{{ currency }}330.00 <span class="fw-normal fs-14">/ {{ currency
                }}4.00
                Tex</span></p>
          </div>
        </div>
      </b-row>
    </b-card-body>
    <b-card-footer class="bg-light-subtle">
      <b-row class="g-3">
        <div class="col-sm">
          <div class="d-flex gap-3">
            <a href="#!" class="text-dark fs-14 d-flex align-items-center gap-1">
              <Icon icon="solar:trash-bin-minimalistic-bold-duotone" class="fs-18" /> Remove
            </a>
            <a href="#!" class="text-dark fs-14 d-flex align-items-center gap-1 ms-3">
              <Icon icon="solar:heart-bold-duotone" class="fs-18" />Add Wishlist
            </a>
          </div>
        </div>
        <div class="col-sm-auto">
          <p class="text-dark fw-medium mb-0">Total : <span class="text-muted">{{ currency }}334.00</span></p>
        </div>
      </b-row>
    </b-card-footer>
  </b-card>
  <b-card no-body class="cart-detail">
    <b-card-body>
      <b-row class="gy-3">
        <div class="col-sm-auto">
          <div class="rounded bg-light avatar-lg d-flex align-items-center justify-content-center">
            <img :src="product8" alt="" class="avatar-lg">
          </div>
        </div>
        <div class="col-sm">
          <div class="ms-lg-3">
            <a href="#!" class="fw-medium text-dark fs-18">Men Dark Brown Wallet</a>
            <div class="d-flex align-items-center gap-3 mt-2">
              <p class="text-dark fw-medium">Color : <span class="text-muted"> Brown</span></p>
              <p class="text-dark fw-medium">Size : <span class="text-muted"> S </span></p>
            </div>
            <div class="quantity mt-2">
              <div class="input-step border bg-body-secondary p-1 rounded d-inline-flex overflow-visible">
                <button type="button" class="minus bg-light text-dark border-0 rounded-1 fs-20 lh-1 h-100" @click="quantity2 && quantity2--">-</button>
                <input type="number" class="text-dark text-center border-0 bg-body-secondary rounded h-100" :value="quantity2" min="0" max="100" readonly>
                <button type="button" class="plus bg-light text-dark border-0 rounded-1 fs-20 lh-1 h-100" @click="quantity2++">+</button>
              </div>
            </div>
          </div>
        </div>
        <div class="col-sm-auto">
          <div class="text-lg-end">
            <p class="fw-medium mb-0">Items Price</p>
            <p class="mt-2 mb-0 fw-semibold fs-17">{{ currency }}132.00 <span class="fw-normal fs-14">/ {{ currency
                }}5.00
                Tex</span></p>
          </div>
        </div>
      </b-row>
    </b-card-body>
    <b-card-footer class="bg-light-subtle">
      <b-row class="g-3">
        <div class="col-sm">
          <div class="d-flex gap-3">
            <a href="#!" class="text-dark fs-14 d-flex align-items-center gap-1">
              <Icon icon="solar:trash-bin-minimalistic-bold-duotone" class="fs-18" /> Remove
            </a>
            <a href="#!" class="text-dark fs-14 d-flex align-items-center gap-1 ms-3">
              <Icon icon="solar:heart-bold-duotone" class="fs-18" />Add Wishlist
            </a>
          </div>
        </div>
        <div class="col-sm-auto">
          <p class="text-dark fw-medium mb-0">Total : <span class="text-muted">{{ currency }}137.00</span></p>
        </div>
      </b-row>
    </b-card-footer>
  </b-card>
  <b-card no-body class="cart-detail">
    <b-card-body>
      <b-row class="gy-3">
        <div class="col-sm-auto">
          <div class="rounded bg-light avatar-lg d-flex align-items-center justify-content-center">
            <img :src="product10" alt="" class="avatar-lg">
          </div>
        </div>
        <div class="col-sm">
          <div class="ms-lg-3">
            <a href="#!" class="fw-medium text-dark fs-18">Kid's Yellow T-shirt</a>
            <div class="d-flex align-items-center gap-3 mt-2">
              <p class="text-dark fw-medium">Color : <span class="text-muted"> Yellow </span></p>
              <p class="text-dark fw-medium">Size : <span class="text-muted"> S </span></p>
            </div>
            <div class="quantity mt-2">
              <div class="input-step border bg-body-secondary p-1 rounded d-inline-flex overflow-visible">
                <button type="button" class="minus bg-light text-dark border-0 rounded-1 fs-20 lh-1 h-100" @click="quantity3 && quantity3--">-</button>
                <input type="number" class="text-dark text-center border-0 bg-body-secondary rounded h-100" :value="quantity3" min="0" max="100" readonly>
                <button type="button" class="plus bg-light text-dark border-0 rounded-1 fs-20 lh-1 h-100" @click="quantity3++">+</button>
              </div>
            </div>
          </div>
        </div>
        <div class="col-sm-auto">
          <div class="text-lg-end">
            <p class="fw-medium mb-0">Items Price</p>
            <p class="mt-2 mb-0 fw-semibold fs-17">{{ currency }}220.00 <span class="fw-normal fs-14">/ {{ currency
                }}3.00
                Tex</span></p>
          </div>
        </div>
      </b-row>
    </b-card-body>
    <b-card-footer class="bg-light-subtle">
      <b-row class="g-3">
        <div class="col-sm">
          <div class="d-flex gap-3">
            <a href="#!" class="text-dark fs-14 d-flex align-items-center gap-1">
              <Icon icon="solar:trash-bin-minimalistic-bold-duotone" class="fs-18" /> Remove
            </a>
            <a href="#!" class="text-dark fs-14 d-flex align-items-center gap-1 ms-3">
              <Icon icon="solar:heart-bold-duotone" class="fs-18" />Add Wishlist
            </a>
          </div>
        </div>
        <div class="col-sm-auto">
          <p class="text-dark fw-medium mb-0">Total : <span class="text-muted">{{ currency }}223.00</span></p>
        </div>
      </b-row>
    </b-card-footer>
  </b-card>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { Icon } from '@iconify/vue';
import { currency } from "@/helpers/constants";
import product1 from "@/assets/images/product/p-1.png";
import product5 from "@/assets/images/product/p-5.png";
import product8 from "@/assets/images/product/p-8.png";
import product10 from "@/assets/images/product/p-10.png";

const quantity = ref(1);
const quantity1 = ref(3);
const quantity2 = ref(1);
const quantity3 = ref(2);

</script>