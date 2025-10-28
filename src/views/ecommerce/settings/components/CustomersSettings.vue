<template>
  <b-row>
    <b-col lg="12">
      <b-card no-body>
        <b-card-header>
          <b-card-title class="d-flex align-items-center gap-1">
            <Icon icon="solar:users-group-two-rounded-bold-duotone" class="text-primary fs-20" />
            Customers Settings
          </b-card-title>
        </b-card-header>
        <b-card-body>
          <b-row class="justify-content-between g-3">
            <b-col lg="2" class="border-end">
              <p>Customers Online</p>
              <div class="d-flex gap-2 align-items-center">
                <b-form-radio name="flexRadioDefault9" checked> Yes </b-form-radio>
                <b-form-radio name="flexRadioDefault9"> No </b-form-radio>
              </div>
            </b-col>
            <b-col lg="2" class="border-end">
              <p>Customers Activity</p>
              <div class="d-flex gap-2 align-items-center">
                <b-form-radio name="flexRadioDefault11" checked> Yes </b-form-radio>
                <b-form-radio name="flexRadioDefault11"> No </b-form-radio>
              </div>
            </b-col>
            <b-col lg="2" class="border-end">
              <p>Customer Searches</p>
              <div class="d-flex gap-2 align-items-center">
                <b-form-radio name="flexRadioDefault7" checked> Yes </b-form-radio>
                <b-form-radio name="flexRadioDefault7"> No </b-form-radio>
              </div>
            </b-col>
            <b-col lg="2" class="border-end">
              <p>Allow Guest Checkout</p>
              <div class="d-flex gap-2 align-items-center">
                <b-form-radio name="flexRadioDefault8" checked> Yes </b-form-radio>
                <b-form-radio name="flexRadioDefault8"> No </b-form-radio>
              </div>
            </b-col>
            <b-col lg="2">
              <p>Login Display Price</p>
              <div class="d-flex gap-2 align-items-center">
                <b-form-radio name="flexRadioDefault6" checked> Yes </b-form-radio>
                <b-form-radio name="flexRadioDefault6"> No </b-form-radio>
              </div>
            </b-col>
          </b-row>
          <b-row class="mt-3">
            <b-col lg="6">
              <b-form>
                <b-form-group label="Max Login Attempts" label-for="login-attempts">
                  <b-form-input type="text" id="login-attempts" placeholder="max" model-value="1 hour" />
                </b-form-group>
              </b-form>
            </b-col>
          </b-row>
        </b-card-body>
      </b-card>
    </b-col>
  </b-row>
</template>
<script setup lang="ts">
import { Icon } from '@iconify/vue';
</script>