<template>
  <b-card no-body>
    <b-card-header>
      <b-card-title>Order Summary</b-card-title>
    </b-card-header>
    <b-card-body>
        <b-table-simple responsive hover class="mb-0">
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
    <b-card-footer class="bg-light-subtle border-top">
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
</script>