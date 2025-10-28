<template>
  <VerticalLayout title="Product List">
    <b-container fluid>
      <b-row>
        <b-col xl="12">
          <b-card no-body>
            <b-card-header class="d-flex justify-content-between align-items-center gap-1">
              <b-card-title class="flex-grow-1">All Product List</b-card-title>

              <router-link :to="{name: 'product.create'}" class="btn btn-sm btn-primary">
                Add Product
              </router-link>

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
                      <b-th style="width: 20px;"> <b-form-checkbox id="customCheck1" class="ms-1" /> </b-th>
                      <b-th>Product Name & Size</b-th>
                      <b-th>Price</b-th>
                      <b-th>Stock</b-th>
                      <b-th>Category</b-th>
                      <b-th>Rating</b-th>
                      <b-th>Action</b-th>
                    </b-tr>
                  </b-thead>
                  <b-tbody>
                    <b-tr v-for="(item, idx) in productData" :key="idx">
                      <b-td>
                        <b-form-checkbox :id="`customCheck${idx}`" class="ms-1" />
                      </b-td>
                      <b-td>
                        <div class="d-flex align-items-center gap-2">
                          <div class="rounded bg-light avatar-md d-flex align-items-center justify-content-center">
                            <img :src="item.image" alt="" class="avatar-md">
                          </div>
                          <div>
                            <a href="#!" class="text-dark fw-medium fs-15">{{ item.title }}</a>
                            <p class="text-muted mb-0 mt-1 fs-13"><span>Size : </span>S , M , L , Xl </p>
                          </div>
                        </div>

                      </b-td>
                      <b-td>{{ currency }}{{ item.price }}</b-td>
                      <b-td>
                        <p class="mb-1 text-muted"><span class="text-dark fw-medium">{{ item.stock.left }} Item</span>
                          Left
                        </p>
                        <p class="mb-0 text-muted">{{ item.stock.sold }} Sold</p>
                      </b-td>
                      <b-td>{{ item.category }}</b-td>
                      <b-td> <span class="badge p-1 bg-light text-dark fs-12 me-1"><i
                            class="bx bxs-star align-text-top fs-14 text-warning me-1"></i> {{ item.rating.star
                          }}</span>
                        {{ item.rating.review }} Review</b-td>
                      <b-td>
                        <div class="d-flex gap-2">
                          <a href="#!" class="btn btn-light btn-sm">
                            <Icon icon="solar:eye-broken" class="align-middle fs-18" />
                          </a>
                          <a href="#!" class="btn btn-soft-primary btn-sm">
                            <Icon icon="solar:pen-2-broken" class="align-middle fs-18" />
                          </a>
                          <a href="#!" class="btn btn-soft-danger btn-sm">
                            <Icon icon="solar:trash-bin-minimalistic-2-broken" class="align-middle fs-18" />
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
    </b-container>
  </VerticalLayout>
</template>
<script setup lang="ts">
import VerticalLayout from "@/layouts/VerticalLayout.vue";
import { Icon } from '@iconify/vue';
import { currency } from "@/helpers/constants";
import { productData } from '@/views/ecommerce/products/list/components/data';
</script>