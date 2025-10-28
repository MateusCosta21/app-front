<template>
  <VerticalLayout title="Invoice List">
    <div class="container-xxl">
      <b-row>
        <b-col lg="3" v-for="(item, idx) in statistics" :key="idx">
          <StatisticsCard :item="item" />
        </b-col>
      </b-row>
      <b-row>
        <b-col xl="12">
          <b-card no-body>
            <b-card-header class="d-flex justify-content-between align-items-center">
              <div>
                <b-card-title>All Invoices List</b-card-title>
              </div>
              <b-dropdown text="This Month" size="sm" variant="outline-light" toggle-class="rounded" menu-class="dropdown-menu-end">
                <b-dropdown-item>Download</b-dropdown-item>
                <b-dropdown-item>Export</b-dropdown-item>
                <b-dropdown-item>Import</b-dropdown-item>
              </b-dropdown>
            </b-card-header>
            <b-card-body class="p-0">
                <b-table-simple responsive hover class="align-middle mb-0 table-centered">
                  <b-thead class="bg-light-subtle">
                    <b-tr>
                      <b-th style="width: 20px;"><b-form-checkbox id="customCheck1" /></b-th>
                      <b-th>Invoice ID</b-th>
                      <b-th>Billing Name</b-th>
                      <b-th>Order Date</b-th>
                      <b-th>Total</b-th>
                      <b-th>Payment Method</b-th>
                      <b-th>Status</b-th>
                      <b-th>Action</b-th>
                    </b-tr>
                  </b-thead>
                  <b-tbody>
                    <b-tr v-for="(item, idx) in invoiceList" :key="idx">
                      <b-td>
                        <b-form-checkbox :id="`customCheck${idx}`" />
                      </b-td>
                      <b-td><a href="javascript: void(0);" class="text-body">#{{ item.id }}</a> </b-td>
                      <b-td><img :src="item.img" class="avatar-sm rounded-circle me-2" alt="..."> {{ item.name }} </b-td>
                      <b-td>{{ item.date }}</b-td>
                      <b-td>{{currency}}{{ item.total }}</b-td>
                      <b-td v-if="item.paymentMethod">{{ toSentenceCase(item.paymentMethod) }}</b-td>
                      <b-td>
                        <span class="badge py-1 px-2"
                          :class="item.status === 'completed' ? 'bg-success-subtle text-success' : item.status === 'cancel' ? 'bg-danger-subtle text-danger' : 'bg-primary-subtle text-primary'">
                          {{ toSentenceCase(item.status) }}
                        </span>
                      </b-td>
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
            </b-card-body>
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
import { toSentenceCase } from "@/helpers/change-casing";
import StatisticsCard from "@/views/ecommerce/invoice/list/components/StatisticsCard.vue";
import { statistics, invoiceList } from "@/views/ecommerce/invoice/list/components/data";
</script>