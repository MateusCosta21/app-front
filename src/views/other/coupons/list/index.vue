<template>
  <VerticalLayout title="Coupons">
    <div class="container-xxl">
      <Widgets />
      <b-row>
        <b-col xl="12">
          <b-card no-body>
            <b-card-header class="d-flex justify-content-between align-items-center">
              <div>
                <b-card-title>All Product List</b-card-title>
              </div>
              <b-dropdown text="This Month" size="sm" variant="outline-light" toggle-class="rounded" menu-class="dropdown-menu-end">
                <b-dropdown-item>Download</b-dropdown-item>
                <b-dropdown-item>Export</b-dropdown-item>
                <b-dropdown-item>Import</b-dropdown-item>
              </b-dropdown>
            </b-card-header>
            <div>
                <b-table-simple responsive hover class="align-middle mb-0 table-centered">
                  <b-thead class="bg-light-subtle">
                    <b-tr>
                      <b-th style="width: 20px;"> <b-form-checkbox id="customCheck" name="customCheck" /> </b-th>
                      <b-th>Product Name & Type</b-th>
                      <b-th>Price</b-th>
                      <b-th>Discount</b-th>
                      <b-th>Code</b-th>
                      <b-th>Start Date</b-th>
                      <b-th>End Date</b-th>
                      <b-th>Status</b-th>
                      <b-th>Action</b-th>
                    </b-tr>
                  </b-thead>
                  <b-tbody>
                    <b-tr v-for="(item, idx) in productData" :key="idx">
                      <b-td>
                        <b-form-checkbox :id="`customCheck${idx}`" />
                      </b-td>
                      <b-td>
                        <div class="d-flex align-items-center gap-2">
                          <div class="rounded bg-light avatar-md d-flex align-items-center justify-content-center">
                            <img :src="item.image" alt="" class="avatar-md">
                          </div>
                          <div>
                            <a href="#!" class="text-dark fw-medium fs-15">{{ item.title }}</a>
                            <p class="text-muted mb-0 mt-1 fs-13">{{ item.category }}</p>
                          </div>
                        </div>
                      </b-td>
                      <b-td>{{ currency }}{{ item.price }}</b-td>
                      <b-td>{{ currency }}{{ item.discount }}</b-td>
                      <b-td>{{ item.code }}</b-td>
                      <b-td>{{ moment(item.date).format("DD MMM YYYY") }}</b-td>
                      <b-td>{{ moment(item.endDate).format("DD MMM YYYY") }}</b-td>
                      <b-td>
                        <span class="badge fs-12"
                          :class="item.productStatus === 'Active' ? 'text-success bg-success-subtle' : 'text-danger bg-danger-subtle'">
                          <i class="bx" :class="item.productStatus === 'Active' ? 'bx-check-double' : 'bx-x'"></i>{{
                          item.productStatus }}
                        </span>
                      </b-td>
                      <b-td>
                        <div class="d-flex gap-2">
                          <a href="#!" class="btn btn-light btn-sm">
                            <Icon icon="solar:eye-broken" class="align-middle fs-18"></Icon>
                          </a>
                          <a href="#!" class="btn btn-soft-primary btn-sm">
                            <Icon icon="solar:pen-2-broken" class="align-middle fs-18"></Icon>
                          </a>
                          <a href="#!" class="btn btn-soft-danger btn-sm">
                            <Icon icon="solar:trash-bin-minimalistic-2-broken" class="align-middle fs-18"></Icon>
                          </a>
                        </div>
                      </b-td>
                    </b-tr>
                  </b-tbody>
                </b-table-simple>
            </div>
            <b-card-footer class="border-top">
              <nav aria-label="Page navigation example">
                <ul class="pagination justify-content-end mb-0">
                  <li class="page-item"><a class="page-link" href="javascript:void(0);">Previous</a></li>
                  <li class="page-item active"><a class="page-link" href="javascript:void(0);">1</a></li>
                  <li class="page-item"><a class="page-link" href="javascript:void(0);">2</a></li>
                  <li class="page-item"><a class="page-link" href="javascript:void(0);">3</a></li>
                  <li class="page-item"><a class="page-link" href="javascript:void(0);">Next</a></li>
                </ul>
              </nav>
            </b-card-footer>
          </b-card>
        </b-col>
      </b-row>
    </div>
  </VerticalLayout>
</template>

<script setup lang="ts">
import VerticalLayout from "@/layouts/VerticalLayout.vue";
import { Icon } from '@iconify/vue';
import moment from 'moment';
import { currency } from "@/helpers/constants";
import Widgets from "@/views/other/coupons/list/components/Widgets.vue";
import { productData } from "@/views/other/coupons/list/components/data";
</script>