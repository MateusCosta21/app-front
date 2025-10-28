<template>
  <VerticalLayout title="Invoice Create">
    <div class="container-xxl">
      <b-row class="justify-content-center">
        <b-col lg="10">
          <b-card no-body>
            <b-card-body>
              <div class="pb-3 mb-4 position-relative border-bottom">
                <b-row class="justify-content-between">
                  <b-col lg="5">
                    <div class="">
                      <div class="w-50 auth-logo border border-primary bg-light-subtle p-2 rounded" style="border-style: dashed !important;">
                        <!-- <LogoBox /> -->

                        <div class="profile-photo-edit">
                          <input id="profile-img-file-input" type="file" class="profile-img-file-input">
                          <label for="profile-img-file-input" class="profile-photo-edit avatar-xs">
                            <img :src="logodark" class="logo-dark me-1 user-profile-image" alt="user-profile-img" height="24">
                          </label>
                        </div>

                      </div>
                      <div class="mt-5 pt-2">
                        <b-form>
                          <div class="mb-3">
                            <b-form-group label="Sender Name" label-for="sender-name" label-class="text-dark">
                              <b-form-input type="text" id="sender-name" placeholder="First name" />
                            </b-form-group>
                          </div>
                        </b-form>
                        <b-form>
                          <div class="mb-3">
                            <b-form-group label="Sender Full Address" label-for="sender-address"
                              label-class="text-dark">
                              <b-form-textarea id="sender-address" placeholder="Enter address" rows="3" />
                            </b-form-group>
                          </div>
                        </b-form>
                        <b-form>
                          <div class="mb-3">
                            <b-form-group label="Phone number" label-for="sender-number" label-class="text-dark">
                              <b-form-input type="number" id="sender-number" placeholder="Number" />
                            </b-form-group>
                          </div>
                        </b-form>
                      </div>
                    </div>
                  </b-col>
                  <b-col lg="5">
                    <b-form>
                      <div class="mb-3">
                        <b-form-group label="Invoice Number :" label-for="invoice-no" label-class="text-dark">
                          <b-form-input id="invoice-no" placeholder="#INV-****" model-value="#INV-0758267/90" />
                        </b-form-group>
                      </div>
                    </b-form>
                    <b-form>
                      <div class="mb-3">
                        <label for="schedule-date" class="form-label text-dark">Issue Date :</label>
                        <FlatPicker id="schedule-date" placeholder="dd-mm-yyyy" v-model="issueDate" />

                      </div>
                    </b-form>
                    <b-form>
                      <div class="mb-3">
                        <label for="due-date" class="form-label text-dark">Due Date :</label>
                        <FlatPicker id="due-date" placeholder="dd-mm-yyyy" v-model="dueDate" />
                      </div>
                    </b-form>
                    <b-form>
                      <label for="product-price" class="form-label text-dark">Amount :</label>
                      <div class="input-group mb-3">
                        <span class="input-group-text fs-20 bg-light text-dark"><i class="bx bx-dollar"></i></span>
                        <input type="number" id="product-price" class="form-control" placeholder="000">
                      </div>
                    </b-form>
                    <b-form>
                      <b-form-group label="Status :" label-for="status" label-class="text-dark">
                        <ChoicesSelect id="status" class="form-control">
                          <option selected>Paid</option>
                          <option value="Cancel">Cancel</option>
                          <option value="Pending">Pending</option>
                        </ChoicesSelect>
                      </b-form-group>
                    </b-form>
                  </b-col>
                </b-row>
              </div>
              <b-row class="justify-content-between">
                <b-col lg="5">
                  <h4 class="mb-3">Issue From :</h4>
                  <b-form>
                    <div class="mb-2">
                      <input type="text" id="buyer-from" class="form-control" placeholder="First name">
                    </div>
                  </b-form>
                  <b-form>
                    <div class="mb-2">
                      <b-form-textarea id="buyer-address" placeholder="Enter address" rows="3" />
                    </div>
                  </b-form>
                  <b-form>
                    <div class="mb-2">
                      <input type="number" id="buyer-number" class="form-control" placeholder="Number">
                    </div>
                  </b-form>
                  <b-form>
                    <div class="mb-2">
                      <input type="email" id="buyer-email" class="form-control" placeholder="Email Address">
                    </div>
                  </b-form>
                </b-col>
                <b-col lg="5">
                  <h4 class="mb-3">Issue For :</h4>
                  <b-form>
                    <div class="mb-2">
                      <input type="text" id="issuer-from" class="form-control" placeholder="First name">
                    </div>
                  </b-form>
                  <b-form>
                    <div class="mb-2">
                      <b-form-textarea id="issuer-address" placeholder="Enter address" rows="3" />
                    </div>
                  </b-form>
                  <b-form>
                    <div class="mb-2">
                      <input type="number" id="issuer-number" class="form-control" placeholder="Number">
                    </div>
                  </b-form>
                  <b-form>
                    <div class="mb-2">
                      <input type="email" id="issuer-email" class="form-control" placeholder="Email Address">
                    </div>
                  </b-form>
                </b-col>
              </b-row>
              <b-row class="mt-4">
                <b-col cols="12">
                  <div class="table-responsive table-borderless text-nowrap table-centered mb-0">
                    <table class="table mb-0">
                      <thead class="bg-light bg-opacity-50">
                        <tr>
                          <th class="border-0 py-2">Product Name</th>
                          <th class="border-0 py-2">Quantity</th>
                          <th class="border-0 py-2">Price</th>
                          <th class="border-0 py-2">Tax</th>
                          <th class="border-0 py-2">Total</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            <div class="d-flex gap-3">
                              <div class="auth-logo border-0 rounded" style="border-style: dashed !important;">
                                <div class="profile-photo-edit">
                                  <input id="profile-img-file-input1" type="file" class="profile-img-file-input1">
                                  <label for="profile-img-file-input1"
                                    class="profile-photo-edit avatar bg-light rounded">
                                    <!-- <img src="" class="me-1 user-profile-image1 img-fluid" alt="user-profile-img1"> -->
                                  </label>
                                </div>
                              </div>
                              <div class="w-75">
                                <b-form>
                                  <div class="mb-3">
                                    <input type="text" id="product-name" class="form-control"
                                      placeholder="Product Name">
                                  </div>
                                </b-form>
                                <b-form>
                                  <div class="mb-3">
                                    <input type="text" id="product-name" class="form-control"
                                      placeholder="Product Size">
                                  </div>
                                </b-form>
                              </div>
                            </div>
                          </td>
                          <td>
                            <div class="quantity">
                              <div
                                class="input-step border bg-body-secondary p-1 rounded d-inline-flex overflow-visible">
                                <button type="button" class="minus bg-light text-dark border-0 rounded-1 fs-20 lh-1 h-100" @click="quantity && quantity--">-</button>
                                <input type="number" class="text-dark text-center border-0 bg-body-secondary rounded h-100" :value="quantity" min="0" max="100" readonly>
                                <button type="button" class="plus bg-light text-dark border-0 rounded-1 fs-20 lh-1 h-100" @click="quantity++">+</button>
                              </div>
                            </div>
                          </td>
                          <td>
                            <b-form>
                              <div class="input-group">
                                <span class="input-group-text fs-20 bg-light text-dark"><i
                                    class="bx bx-dollar"></i></span>
                                <input type="number" id="product-price-table" class="form-control" placeholder="000">
                              </div>
                            </b-form>
                          </td>
                          <td>
                            <b-form>
                              <div class="input-group">
                                <span class="input-group-text fs-20 bg-light text-dark"><i
                                    class="bx bx-dollar"></i></span>
                                <input type="number" id="product-tax" class="form-control" placeholder="000">
                              </div>
                            </b-form>
                          </td>
                          <td class="">
                            <b-form>
                              <div class="input-group">
                                <span class="input-group-text fs-20 bg-light text-dark"><i
                                    class="bx bx-dollar"></i></span>
                                <input type="number" id="total" class="form-control" placeholder="000">
                              </div>
                            </b-form>
                          </td>
                        </tr>
                      </tbody>

                    </table>
                  </div>
                  <div class="text-end border-top">
                    <div class="pt-3">
                      <a href="#!" class="btn btn-primary">Clear Product</a>{{ ' ' }}
                      <a href="#!" class="btn btn-outline-primary">Add More</a>
                    </div>
                  </div>
                </b-col>
              </b-row>
              <b-row class="justify-content-end">
                <b-col lg="4">
                  <label for="sub-total" class="form-label text-dark">Sub Total :</label>
                  <div class="input-group mb-3">
                    <span class="input-group-text fs-20 bg-light text-dark"><i class="bx bx-dollar"></i></span>
                    <input type="number" id="sub-total" class="form-control" placeholder="000">
                  </div>
                  <label for="discount-price" class="form-label text-dark">Discount :</label>
                  <div class="input-group mb-3">
                    <span class="input-group-text fs-20 bg-light text-dark"><i class="bx bx-dollar"></i></span>
                    <input type="number" id="discount-price" class="form-control" placeholder="000">
                  </div>
                  <label for="discount-price" class="form-label text-dark">Estimated Tax (15.5%) :</label>
                  <div class="input-group mb-3">
                    <span class="input-group-text fs-20 bg-light text-dark"><i class="bx bx-dollar"></i></span>
                    <input type="number" id="discount-price" class="form-control" placeholder="000">
                  </div>
                  <div class="border-top">
                    <label for="grand-total" class="form-label text-dark pt-3">Grand Amount :</label>
                    <div class="input-group mb-3">
                      <span class="input-group-text fs-20 bg-light text-dark"><i class="bx bx-dollar"></i></span>
                      <input type="number" id="grand-total" class="form-control" placeholder="000">
                    </div>
                  </div>
                </b-col>
              </b-row>
              <b-row class="mt-3">
                <b-col lg="12">
                  <div class="alert alert-danger alert-icon p-2" role="alert">
                    <div class="d-flex align-items-center">
                      <div
                        class="avatar-sm rounded bg-danger d-flex justify-content-center align-items-center fs-18 me-2 flex-shrink-0">
                        <i class="bx bx-info-circle text-white"></i>
                      </div>
                      <div class="flex-grow-1">
                        All accounts are to be paid within 7 days from receipt of invoice. To be paid by cheque or
                        credit
                        card or direct payment online. If account is not paid within 7 days the credits details supplied
                        as confirmation of work undertaken will be charged the agreed quoted fee noted above.
                      </div>
                    </div>
                  </div>
                </b-col>
              </b-row>
            </b-card-body>
          </b-card>
        </b-col>
      </b-row>
    </div>
  </VerticalLayout>
</template>
<script setup lang="ts">
import VerticalLayout from "@/layouts/VerticalLayout.vue";
import { ref } from "vue";
import logodark from "@/assets/images/logo-dark.png";

const issueDate = ref();
const dueDate = ref();
const quantity = ref(1);
</script>