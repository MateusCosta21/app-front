<template>
  <b-card no-body>
    <b-card-header>
      <b-card-title>Order Summary</b-card-title>
    </b-card-header>
    <b-card-body>
        <div class="d-flex align-items-center gap-3 mb-4">
          <div class="rounded bg-light avatar d-flex align-items-center justify-content-center">
            <img :src="product1" alt="" class="avatar">
          </div>
          <div>
            <a href="#!" class="text-dark fw-medium fs-15">Men Black Slim Fit T-shirt</a>
            <p class="text-muted mb-0 mt-1 fs-13"><span>Size : </span>M</p>
          </div>
          <div class="ms-auto text-end">
            <p class="text-dark fw-medium mb-1">{{currency}}83.00</p>
            <p class="mb-0">Q. 01</p>
          </div>
        </div>
        <div class="d-flex align-items-center gap-3 mb-4">
          <div class="rounded bg-light avatar d-flex align-items-center justify-content-center">
            <img :src="product5" alt="" class="avatar">
          </div>
          <div>
            <a href="#!" class="text-dark fw-medium fs-15">Dark Green Cargo Pent</a>
            <p class="text-muted mb-0 mt-1 fs-13"><span>Size : </span>M</p>
          </div>
          <div class="ms-auto text-end">
            <p class="text-dark fw-medium mb-1">{{currency}}334.00</p>
            <p class="mb-0">Q. 03</p>
          </div>
        </div>
        <div class="d-flex align-items-center gap-3 mb-4">
          <div class="rounded bg-light avatar d-flex align-items-center justify-content-center">
            <img :src="product8" alt="" class="avatar">
          </div>
          <div>
            <a href="#!" class="text-dark fw-medium fs-15">Men Dark Brown Wallet</a>
            <p class="text-muted mb-0 mt-1 fs-13"><span>Size : </span>S</p>
          </div>
          <div class="ms-auto text-end">
            <p class="text-dark fw-medium mb-1">{{currency}}137.00</p>
            <p class="mb-0">Q. 01</p>
          </div>
        </div>
        <div class="d-flex align-items-center gap-3 mb-4">
          <div class="rounded bg-light avatar d-flex align-items-center justify-content-center">
            <img :src="product10" alt="" class="avatar">
          </div>
          <div>
            <a href="#!" class="text-dark fw-medium fs-15">Kid's Yellow T-shirt</a>
            <p class="text-muted mb-0 mt-1 fs-13"><span>Size : </span>S</p>
          </div>
          <div class="ms-auto text-end">
            <p class="text-dark fw-medium mb-1">{{currency}}223.00</p>
            <p class="mb-0">Q. 02</p>
          </div>
        </div>
        <b-table-simple responsive class="mb-0">
          <b-tbody>
            <b-tr>
              <b-td class="px-0">
                <p class="d-flex mb-0 align-items-center gap-1">
                  <Icon icon="solar:clipboard-text-broken" /> Sub Total :
                </p>
              </b-td>
              <b-td class="text-end text-dark fw-medium px-0">{{currency}}777.00</b-td>
            </b-tr>
            <b-tr>
              <b-td class="px-0">
                <p class="d-flex mb-0 align-items-center gap-1">
                  <Icon icon="solar:ticket-broken" class="align-middle" /> Discount :
                </p>
              </b-td>
              <b-td class="text-end text-dark fw-medium px-0">-{{currency}}60.00</b-td>
            </b-tr>
            <b-tr>
              <b-td class="px-0">
                <p class="d-flex mb-0 align-items-center gap-1">
                  <Icon icon="solar:kick-scooter-broken" class="align-middle" /> Delivery Charge :
                </p>
              </b-td>
              <b-td class="text-end text-dark fw-medium px-0">{{currency}}00.00</b-td>
            </b-tr>
            <b-tr>
              <b-td class="px-0">
                <p class="d-flex mb-0 align-items-center gap-1">
                  <Icon icon="solar:calculator-minimalistic-broken" class="align-middle" /> Estimated
                  Tax
                  (15.5%) :
                </p>
              </b-td>
              <b-td class="text-end text-dark fw-medium px-0">{{currency}}20.00</b-td>
            </b-tr>
          </b-tbody>
        </b-table-simple>
    </b-card-body>
    <b-card-footer class="bg-light-subtle">
      <div class="d-flex align-items-center justify-content-between">
        <div>
          <p class="fw-medium text-dark mb-0">Total Amount</p>
        </div>
        <div>
          <p class="fw-medium text-dark mb-0">{{currency}}737.00</p>
        </div>
      </div>
      <div class="alert alert-warning alert-icon mt-3 mb-0" role="alert">
        <div class="d-flex align-items-center">
          <div
            class="avatar-sm rounded bg-warning d-flex justify-content-center align-items-center fs-22 me-2 flex-shrink-0">
            <Icon icon="solar:kick-scooter-broken" class="align-middle text-white" />
          </div>
          <div class="flex-grow-1">
            Estimated Delivery by 25 April, 2024
          </div>
        </div>
      </div>
    </b-card-footer>
  </b-card>
</template>
<script setup lang="ts">
import { Icon } from '@iconify/vue';
import { currency } from "@/helpers/constants";
import product1 from "@/assets/images/product/p-1.png"
import product5 from "@/assets/images/product/p-5.png"
import product8 from "@/assets/images/product/p-8.png"
import product10 from "@/assets/images/product/p-10.png"
</script>