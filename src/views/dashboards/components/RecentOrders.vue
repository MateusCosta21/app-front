<template>
  <b-row>
    <b-col>
      <b-card no-body>
        <b-card-body>
          <div class="d-flex align-items-center justify-content-between">
            <b-card-title> Recent Orders </b-card-title>
            <a href="#!" class="btn btn-sm btn-soft-primary">
              <i class="bx bx-plus me-1"></i>Create Order
            </a>
          </div>
        </b-card-body>
          <b-table-simple responsive class="table-centered mb-0">
            <b-thead class="bg-light bg-opacity-50">
              <b-tr>
                <b-th class="ps-3">Order ID.</b-th>
                <b-th>Date</b-th>
                <b-th>Product</b-th>
                <b-th>Customer Name</b-th>
                <b-th>Email ID</b-th>
                <b-th>Phone No.</b-th>
                <b-th>Address</b-th>
                <b-th>Payment Type</b-th>
                <b-th>Status</b-th>
              </b-tr>
            </b-thead>
            <b-tbody>
              <b-tr v-for="(item, idx) in recentOrder" :key="idx">
                <b-td class="ps-3">
                  <router-link :to="`/order/${item.id}`">#{{ item.id }}</router-link>
                </b-td>
                <b-td>{{ item.date }}</b-td>
                <b-td>
                  <img :src="item.product" alt="product-1(1)" class="img-fluid avatar-sm">
                </b-td>
                <b-td>
                  <a href="#!">{{ item.name }}</a>
                </b-td>
                <b-td>{{ item.email }}</b-td>
                <b-td>{{ item.phone }}</b-td>
                <b-td>{{ item.location }}</b-td>
                <b-td>{{ kebabToTitleCase(item.paymentMethod) }}</b-td>
                <b-td>
                  <i class="bx bxs-circle me-1" :class="item.status === 'completed' ? 'text-success' : 'text-danger'"></i>{{ toSentenceCase(item.status) }}
                </b-td>
              </b-tr>
            </b-tbody>
          </b-table-simple>
        <b-card-footer class="border-top">
          <b-row class="g-3">
            <div class="col-sm">
              <div class="text-muted"> Showing <span class="fw-semibold">5 </span>of<span class="fw-semibold"> 90,521 </span>orders</div>
            </div>
            <div class="col-sm-auto">
              <ul class="pagination m-0">
                <li class="page-item"><a href="#" class="page-link"><i class="bx bx-left-arrow-alt"></i></a></li>
                <li class="page-item active"><a href="#" class="page-link">1</a></li>
                <li class="page-item"><a href="#" class="page-link">2</a></li>
                <li class="page-item"><a href="#" class="page-link">3</a></li>
                <li class="page-item"><a href="#" class="page-link"><i class="bx bx-right-arrow-alt"></i></a></li>
              </ul>
            </div>
          </b-row>
        </b-card-footer>
      </b-card>
    </b-col>
  </b-row>
</template>
<script setup lang="ts">
import { kebabToTitleCase, toSentenceCase } from "@/helpers/change-casing";
import { recentOrder } from '@/views/dashboards/data';
</script>