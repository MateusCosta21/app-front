<template>
  <div class="mt-3">
    <b-row>
      <b-col lg="3">
        <b-card-title>Shipping Details</b-card-title>
      </b-col>
      <b-col lg="9">
        <b-row>
          <b-col lg="12">
            <h5 class="mb-4">Shipping Address :</h5>
            <b-form>
              <div class="mb-3">
                <b-form-group label="Full Address" label-for="your-address">
                  <b-form-textarea id="your-address" placeholder="Enter address" rows="3" />
                </b-form-group>
              </div>
            </b-form>
          </b-col>
          <b-col lg="4">
            <b-form>
              <div class="mb-3">
                <b-form-group label="Zip-Code" label-for="your-zipcode">
                  <b-form-input type="number" id="your-zipcode" placeholder="zip-code" />
                </b-form-group>
              </div>
            </b-form>
          </b-col>
          <b-col lg="4">
            <b-form>
              <b-form-group label="City" label-for="choices-city">
                <ChoicesSelect id="choices-city" class="form-control" :choice-options="{ dataChoicesGroups: true }">
                  <option value="">Choose a city</option>
                  <optgroup label="UK">
                    <option value="London">London</option>
                    <option value="Manchester">Manchester</option>
                    <option value="Liverpool">Liverpool</option>
                  </optgroup>
                  <optgroup label="FR">
                    <option value="Paris">Paris</option>
                    <option value="Lyon">Lyon</option>
                    <option value="Marseille">Marseille</option>
                  </optgroup>
                  <optgroup label="DE" disabled>
                    <option value="Hamburg">Hamburg</option>
                    <option value="Munich">Munich</option>
                    <option value="Berlin">Berlin</option>
                  </optgroup>
                  <optgroup label="US">
                    <option value="New York">New York</option>
                    <option value="Washington" disabled>
                      Washington
                    </option>
                    <option value="Michigan">Michigan</option>
                  </optgroup>
                  <optgroup label="SP">
                    <option value="Madrid">Madrid</option>
                    <option value="Barcelona">Barcelona</option>
                    <option value="Malaga">Malaga</option>
                  </optgroup>
                  <optgroup label="CA">
                    <option value="Montreal">Montreal</option>
                    <option value="Toronto">Toronto</option>
                    <option value="Vancouver">Vancouver</option>
                  </optgroup>
                </ChoicesSelect>
              </b-form-group>
            </b-form>
          </b-col>
          <b-col lg="4">
            <b-form>
              <b-form-group label="Country" label-for="choices-country">
                <ChoicesSelect id="choices-country" class="form-control" :choice-options="{ dataChoicesGroups: true }">
                  <option value="">Choose a country</option>
                  <optgroup label="">
                    <option value="">United Kingdom</option>
                    <option value="Fran">France</option>
                    <option value="Netherlands">Netherlands</option>
                    <option value="U.S.A">U.S.A</option>
                    <option value="Denmark">Denmark</option>
                    <option value="Canada">Canada</option>
                    <option value="Australia">Australia</option>
                    <option value="India">India</option>
                    <option value="Germany">Germany</option>
                    <option value="Spain">Spain</option>
                    <option value="United Arab Emirates">United Arab Emirates</option>
                  </optgroup>
                </ChoicesSelect>
              </b-form-group>
            </b-form>
          </b-col>
        </b-row>
        <div class="mt-2">
          <a href="#!" class="link-primary fw-medium">+ Add New Billing Address</a>
        </div>

        <h5 class="my-4">Shipping Method :</h5>
        <b-row class="gy-2">
          <b-col lg="6">
            <div class="form-check form-checkbox-primary ps-0">
              <label for="shipping-1" class="w-100 mb-2">
                <div class="d-flex align-items-center p-2 rounded gap-2 border">
                  <div class="d-flex align-items-center gap-2">
                    <div class="rounded-3 bg-light avatar-md d-flex align-items-center justify-content-center">
                      <img :src="dhl" alt="" class="avatar rounded">
                    </div>
                    <div>
                      <h5 class="text-dark fw-medium">
                        DHL Fast Services
                      </h5>
                      <p class="mb-0 text-dark">
                        Delivery -
                        <span class="text-muted fw-normal">Today</span>
                      </p>
                    </div>
                  </div>
                  <div class="ms-auto">
                    <p class="mb-2">{{ currency }}10.00</p>
                    <input class="form-check-input float-end" type="radio" name="shipping" id="shipping-1">
                  </div>
                </div>
              </label>
            </div>
          </b-col>

          <b-col lg="6">
            <div class="form-check form-checkbox-primary ps-0">
              <label for="shipping-2" class="w-100">
                <div class="d-flex align-items-center p-2 rounded gap-2 border">
                  <div class="d-flex align-items-center gap-2">
                    <div class="rounded-3 bg-light avatar-md d-flex align-items-center justify-content-center">
                      <img :src="fedex" alt="" class="avatar rounded">
                    </div>
                    <div>
                      <h5 class="text-dark fw-medium">
                        FedEx Services
                      </h5>
                      <p class="mb-0 text-dark">
                        Delivery -
                        <span class="text-muted fw-normal">Today</span>
                      </p>
                    </div>
                  </div>
                  <div class="ms-auto">
                    <p class="mb-2">{{ currency }}10.00</p>
                    <input class="form-check-input float-end" type="radio" name="shipping" id="shipping-2">
                  </div>
                </div>
              </label>
            </div>
          </b-col>

          <b-col lg="6">
            <div class="form-check form-checkbox-primary ps-0">
              <label for="shipping-3" class="w-100">
                <div class="d-flex align-items-center p-2 rounded gap-2 border">
                  <div class="d-flex align-items-center gap-2">
                    <div class="rounded-3 bg-light avatar-md d-flex align-items-center justify-content-center">
                      <img :src="ups" alt="" class="avatar rounded">
                    </div>
                    <div>
                      <h5 class="text-dark fw-medium">
                        UPS Services
                      </h5>
                      <p class="mb-0 text-dark">
                        Delivery -
                        <span class="text-muted fw-normal">Tomorrow</span>
                      </p>
                    </div>
                  </div>
                  <div class="ms-auto">
                    <p class="mb-2">{{ currency }}8.00</p>
                    <input class="form-check-input float-end" type="radio" name="shipping" id="shipping-3">
                  </div>
                </div>
              </label>
            </div>
          </b-col>

          <b-col lg="6">
            <div class="form-check form-checkbox-primary ps-0">
              <label for="shipping-4" class="w-100">
                <div class="d-flex align-items-center p-2 rounded gap-2 border">
                  <div class="d-flex align-items-center gap-2">
                    <div class="rounded-3 bg-light avatar-md d-flex align-items-center justify-content-center">
                      <Icon icon="solar:box-bold-duotone" class="fs-36 text-warning" />
                    </div>
                    <div>
                      <h5 class="text-dark fw-medium">
                        Our Courier Services
                      </h5>
                      <p class="mb-0 text-dark">
                        Delivery -
                        <span class="text-muted fw-normal">25 Apr 2024</span>
                      </p>
                    </div>
                  </div>
                  <div class="ms-auto">
                    <p class="mb-2">{{ currency }}0.00</p>
                    <input class="form-check-input float-end" type="radio" name="shipping" id="shipping-4" checked>
                  </div>
                </div>
              </label>
            </div>
          </b-col>
        </b-row>
      </b-col>
    </b-row>
  </div>
</template>
<script setup lang="ts">
import { Icon } from '@iconify/vue';
import { currency } from "@/helpers/constants";
import dhl from "@/assets/images/brands/dhl.png";
import fedex from "@/assets/images/brands/fedex.png";
import ups from "@/assets/images/brands/ups.png";
</script>