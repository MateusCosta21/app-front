<template>
  <VerticalLayout title="Order Checkout">
    <div class="container-xxl">
      <b-row>
        <b-col lg="8">
          <b-card no-body>
            <b-card-body>
              <PersonalDetails />
              <ShippingDetails />
              <PaymentMethod />
            </b-card-body>
          </b-card>
        </b-col>
        <b-col lg="4">
          <PromoCode />
          <OrderSummary />
          <div class="main-btn my-4 text-end">
            <router-link :to="{name: 'orders.cart'}" class="btn btn-danger">Back To Cart</router-link>{{ ' ' }}
            <a href="#!" class="btn btn-success" @click="modal = !modal">Checkout Order</a>
          </div>
          <Notification />
        </b-col>
      </b-row>
    </div>
  </VerticalLayout>

  <b-modal v-model="modal" hide-header hide-footer>
    <b-card no-body class="border-0 mb-0">
      <b-card-body>
        <b-form class="">
          <b-row class="align-items-center">
            <b-col lg="12">
              <div class="check-icon text-center">
                <img :src="party" alt="" class="img-fluid">
                <h4 class="fw-semibold mt-3">Thank You !</h4>
                <p class="mb-1">Your Transaction Was Successful</p>
                <p><span class="text-dark fw-medium">Order Id</span> : #0758267/90</p>
              </div>
              <hr>
              <b-row class="justify-content-between">
                <b-col lg="4" cols="6">
                  <span class="fw-semibold text-muted fs-14">Date</span>
                  <p class="text-dark fw-medium mt-1">
                    23 April, 2024</p>
                </b-col>
                <b-col lg="4" cols="6" class="text-end">
                  <span class="fw-semibold text-muted fs-14">Time</span>
                  <p class="text-dark fw-medium">
                    11:28 AM</p>
                </b-col>
              </b-row>
              <b-row class="justify-content-between mt-3 align-items-center">
                <b-col lg="6" cols="6">
                  <span class="fw-semibold text-muted fs-14">To</span>
                  <p class="text-dark fw-medium mb-0 mt-1">Gaston Lapierre</p>
                  <p class="mb-0">hello@dundermuffilin.com</p>
                </b-col>
                <b-col lg="4" cols="6" class="text-end">
                  <img :src="avatar1" alt="" class="avatar rounded-circle">
                </b-col>
              </b-row>
              <b-row class="justify-content-between mt-3 align-items-center">
                <b-col lg="6" cols="6">
                  <span class="fw-semibold text-muted fs-14">Amount</span>
                  <h5 class="fw-medium mt-1">{{currency}}737.00</h5>
                </b-col>
                <b-col lg="4" cols="6" class="text-end">
                  <span class="text-success fw-semibold">Completed <i
                      class="bx bx-check-circle align-middle"></i></span>
                </b-col>
              </b-row>
            </b-col>
          </b-row>
        </b-form>
      </b-card-body>
      <div data-bs-theme="dark">
        <b-card-footer class="d-flex align-items-center border-0 bg-body gap-3 rounded">
          <div class="rounded-3 avatar bg-light d-flex align-items-center justify-content-center">
            <img :src="mastercard" alt="" class="avatar-sm">
          </div>
          <div class="d-block">
            <p class="text-white fw-semibold mb-0"> Credit/Debit Card</p>
            <p class="mb-0 text-white-50"> <span>Master Card ending **** 7812</span>
            </p>
          </div>
          <div class="ms-auto">
            <a href="#!" class="text-primary fs-30" data-bs-toggle="tooltip" data-bs-title="Download Invoice"
              data-bs-placement="bottom">
              <Icon icon="solar:download-square-bold" class="align-middle" />
            </a>
          </div>
        </b-card-footer>
      </div>
    </b-card>
  </b-modal>
</template>
<script setup lang="ts">
import VerticalLayout from "@/layouts/VerticalLayout.vue";
import { Icon } from '@iconify/vue';
import { ref } from "vue";
const modal = ref(false);

import { currency } from "@/helpers/constants";
import party from '@/assets/images/party.png'
import mastercard from '@/assets/images/card/mastercard.svg'
import avatar1 from '@/assets/images/users/avatar-1.jpg'

import PersonalDetails from "@/views/ecommerce/orders/checkout/components/PersonalDetails.vue";
import ShippingDetails from "@/views/ecommerce/orders/checkout/components/ShippingDetails.vue";
import PaymentMethod from "@/views/ecommerce/orders/checkout/components/PaymentMethod.vue";
import PromoCode from "@/views/ecommerce/orders/checkout/components/PromoCode.vue";
import OrderSummary from "@/views/ecommerce/orders/checkout/components/OrderSummary.vue";
import Notification from "@/views/ecommerce/orders/checkout/components/Notification.vue";
</script>