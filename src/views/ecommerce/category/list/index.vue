<template>
  <VerticalLayout title="Categories List">
    <div class="container-xxl">
    <b-row>
      <b-col md="6" xl="3" v-for="(item, idx) in widgetsData" :key="idx">
        <WidgetCard :item="item" />
      </b-col>
    </b-row>

    <b-row>
      <b-col xl="12">
        <b-card no-body>
          <b-card-header class="d-flex justify-content-between align-items-center gap-1">
            <b-card-title class="flex-grow-1">All Categories List</b-card-title>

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
                    <b-th style="width: 20px;"><b-form-checkbox id="customCheck1" /></b-th>
                    <b-th>Categories</b-th>
                    <b-th>Starting Price</b-th>
                    <b-th>Create by</b-th>
                    <b-th>ID</b-th>
                    <b-th>Product Stock</b-th>
                    <b-th>Action</b-th>
                  </b-tr>
                </b-thead>
                <b-tbody>
                  <b-tr v-for="(item, idx) in categoryList" :key="idx">
                    <b-td>
                      <b-form-checkbox :id="`customCheck${idx}`" />
                    </b-td>
                    <b-td>
                      <div class="d-flex align-items-center gap-2">
                        <div class="rounded bg-light avatar-md d-flex align-items-center justify-content-center">
                          <img :src="item.img" alt="" class="avatar-md">
                        </div>
                        <p class="text-dark fw-medium fs-15 mb-0">{{ item.categories }}</p>
                      </div>

                    </b-td>
                    <b-td>{{ item.price }}</b-td>
                    <b-td>{{ toSentenceCase(item.createBy) }}</b-td>
                    <b-td>{{ item.id }}</b-td>
                    <b-td>{{ item.stock }}</b-td>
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
    </div>
  </VerticalLayout>
</template>
<script setup lang="ts">
import VerticalLayout from "@/layouts/VerticalLayout.vue";
import { Icon } from '@iconify/vue';
import { toSentenceCase } from "@/helpers/change-casing";
import { widgetsData, categoryList } from "@/views/ecommerce/category/list/components/data";
import WidgetCard from "@/views/ecommerce/category/list/components/WidgetCard.vue";
</script>