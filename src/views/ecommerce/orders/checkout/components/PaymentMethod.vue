<template>
  <div class="mt-5">
    <b-row>
      <b-col lg="3">
        <b-card-title>Payment Method</b-card-title>
      </b-col>
      <b-col lg="9">
        <b-card no-body class="border-0">
          <div class="accordion" id="accordionExample">
            <b-card no-body>
              <b-card-header class="p-0" id="pay-pal">
                <h2 class="mb-0">
                  <button class="btn btn-light w-100 collapsed rounded-0 border-bottom rounded-top-1" type="button"
                    data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo" v-b-toggle.collapseTwo>
                    <div class="d-flex align-items-center justify-content-between">
                      <span class="fs-5">Paypal</span>
                      <img :src="paypal" alt="" class="avatar-sm">
                    </div>
                  </button>
                </h2>
                <p class="p-3 mb-0">
                  Safe Payment Online Credit card needed. PayPal account is not necessary
                </p>
              </b-card-header>
              <b-collapse id="collapseTwo" aria-labelledby="pay-pal" data-bs-parent="#accordionExample">
                <b-card-body>
                  <input type="text" class="form-control" placeholder="Paypal email">
                </b-card-body>
              </b-collapse>
            </b-card>
            <b-card no-body class="mb-0">
              <b-card-header class="p-0">
                <h2 class="mb-0">
                  <button class="btn btn-light w-100 collapsed rounded-0 border-bottom rounded-top-1" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne" v-b-toggle.collapseOne>
                    <div class="d-flex align-items-center justify-content-between">
                      <span class="fs-5">Credit card</span>
                      <div class="icons text-end">
                        <img :src="mastercard" alt="" class="avatar-sm">
                        <img :src="stripe" alt="" class="avatar-sm">
                        <img :src="visa" alt="" class="avatar-sm">
                      </div>
                    </div>
                  </button>
                </h2>
                <p class="p-3 mb-0">
                  Safe Money Transfer using your bank account. Visa , Master Card ,Discover , American Express
                </p>
              </b-card-header>
              <b-collapse id="collapseOne" aria-labelledby="headingOne" data-bs-parent="#accordionExample" visible>
                <div class="p-3">
                  <b-form>
                    <div class="mb-3">
                      <b-form-group label="Card Number" label-for="card-number">
                        <b-form-input type="number" id="card-number" placeholder="0000 0000 0000 0000" max="16"
                          maxlength="16" required />
                      </b-form-group>
                    </div>
                  </b-form>
                  <b-row>
                    <b-col md="6">
                      <div class="mb-3">
                        <label for="ex-date" class="form-label">Expiry Date</label>
                        <FlatPicker id="ex-date" placeholder="dd-mm-yyyy" v-model="basic" />
                      </div>
                    </b-col>
                    <b-col md="6">
                      <div class="mb-3">
                        <b-form-group label="CVC/CVV" label-for="card-cvv">
                          <b-form-input type="number" id="card-cvv" placeholder="000" min="0" max="3" maxlength="3" required />
                        </b-form-group>
                      </div>
                    </b-col>
                  </b-row>
                  <div class="alert alert-success mb-0 d-flex align-items-center gap-2" role="alert">
                    <Icon icon="solar:shield-check-bold" class="fs-28 align-middle" />
                    We adhere entirely to the data security standards of the payment card industry.
                  </div>
                </div>
              </b-collapse>
            </b-card>
          </div>
        </b-card>
      </b-col>
    </b-row>
  </div>
</template>
<script setup lang="ts">
import { Icon } from '@iconify/vue';
import {ref} from "vue"

const basic = ref();

import paypal from "@/assets/images/card/paypal.svg"
import mastercard from "@/assets/images/card/mastercard.svg"
import stripe from "@/assets/images/card/stripe.svg"
import visa from "@/assets/images/card/visa.svg"
</script>