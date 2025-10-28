<template>
  <VerticalLayout title="Warehouse List">
    <div class="container-xxl">
    <b-row>
      <b-col md="6" xl="3" v-for="(item, idx) in statistics" :key="idx">
        <StatisticsCard :item="item" :idx="idx" :data="statistics" />
      </b-col>
    </b-row>

    <b-row>
      <b-col xl="12">
        <b-card no-body>
          <b-card-header class="d-flex justify-content-between align-items-center">
            <div>
              <b-card-title>All Warehouse List</b-card-title>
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
                    <b-th style="width: 20px;"> <b-form-checkbox id="customCheck1" /> </b-th>
                    <b-th>Warehouse ID</b-th>
                    <b-th>Warehouse Name</b-th>
                    <b-th>Location</b-th>
                    <b-th>Manager</b-th>
                    <b-th>Contact Number</b-th>
                    <b-th>Stock Available </b-th>
                    <b-th>Stock Shipping</b-th>
                    <b-th>Warehouse Revenue</b-th>
                    <b-th>Action</b-th>
                  </b-tr>
                </b-thead>
                <b-tbody>
                  <b-tr v-for="(item, idx) in warehouseData" :key="idx">
                    <b-td>
                      <b-form-checkbox :id="`customCheck${idx}`" />
                    </b-td>
                    <b-td>{{ item.id }}</b-td>
                    <b-td>{{ item.name }}</b-td>
                    <b-td>{{ item.location }}</b-td>
                    <b-td>{{ item.manager }}</b-td>
                    <b-td>{{ item.contactNumber }}</b-td>
                    <b-td>{{ item.stock.available }}</b-td>
                    <b-td>{{ item.stock.shipping }}</b-td>
                    <b-td>{{currency}}{{ item.revenue }}</b-td>
                    <b-td>
                      <div class="d-flex gap-2">
                        <a href="#!" class="btn btn-light btn-sm">
                          <Icon icon="solar:eye-broken" class="align-middle fs-18" />
                        </a>
                        <a href="#!" class="btn btn-soft-primary btn-sm" data-bs-toggle="modal"
                          data-bs-target="#staticBackdrop">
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
import { currency } from "@/helpers/constants";
import { statistics, warehouseData } from '@/views/ecommerce/inventory/warehouse/components/data';
import StatisticsCard from "@/views/ecommerce/inventory/warehouse/components/StatisticsCard.vue";
</script>