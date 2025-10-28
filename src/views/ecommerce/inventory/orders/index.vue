<template>
  <VerticalLayout title="Received Orders">
    <div class="container-xxl">
      <b-row>
        <b-col md="6" xl="3" v-for="(item, idx) in statistics" :key="idx">
          <StatisticsCard :item="item" />
        </b-col>
      </b-row>

      <b-row>
        <b-col xl="12">
          <b-card no-body>
            <b-card-header class="d-flex justify-content-between align-items-center">
              <div>
                <b-card-title>All Received Order</b-card-title>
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
                    <b-th>Order ID</b-th>
                    <b-th>Customer</b-th>
                    <b-th>Items</b-th>
                    <b-th>Amount</b-th>
                    <b-th>Payment Status</b-th>
                    <b-th>Received Status</b-th>
                    <b-th>Action</b-th>
                  </b-tr>
                </b-thead>
                <b-tbody>
                  <b-tr v-for="(item, idx) in orders" :key="idx">
                    <b-td>#{{ item.id }}</b-td>
                    <b-td>{{ item.customer }}</b-td>
                    <b-td>{{ item.items }}</b-td>
                    <b-td>{{ currency }}{{ item.amount }}</b-td>
                    <b-td><span
                        :class="`badge bg-${item.paymentStatus === 'Paid' ? 'secondary' : 'warning'} text-white py-1 px-2`">{{ item.paymentStatus }}</span></b-td>
                    <b-td><span class="badge py-1 px-2"
                        :class="item.receivedStatus === 'delivered' ? 'bg-success-subtle text-success' : item.receivedStatus === 'failed' ? 'bg-danger-subtle text-danger' : 'bg-warning-subtle text-warning'">{{ toSentenceCase(item.receivedStatus) }}</span></b-td>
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
import { toSentenceCase } from "@/helpers/change-casing";
import { statistics, orders } from '@/views/ecommerce/inventory/orders/components/data';
import StatisticsCard from '@/views/ecommerce/inventory/orders/components/StatisticsCard.vue';
</script>