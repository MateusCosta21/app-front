<template>
  <b-card no-body>
    <b-card-header>
      <b-card-title>Product</b-card-title>
    </b-card-header>
    <b-card-body>
        <b-table-simple responsive hover class="align-middle mb-0 table-centered">
          <b-thead class="bg-light-subtle border-bottom">
            <b-tr>
              <b-th>Product Name & Size</b-th>
              <b-th>Status</b-th>
              <b-th>Quantity</b-th>
              <b-th>Price</b-th>
              <b-th>Text</b-th>
              <b-th>Amount</b-th>
            </b-tr>
          </b-thead>
          <b-tbody>
            <b-tr v-for="(item, idx) in productList" :key="idx">
              <b-td>
                <div class="d-flex align-items-center gap-2">
                  <div class="rounded bg-light avatar-md d-flex align-items-center justify-content-center">
                    <img :src="item.img" alt="" class="avatar-md">
                  </div>
                  <div>
                    <a href="#!" class="text-dark fw-medium fs-15">{{ item.name }}</a>
                    <p class="text-muted mb-0 mt-1 fs-13"><span>Size : </span>{{ item.size }}</p>
                  </div>
                </div>
              </b-td>
              <b-td>
                <span class="badge px-2 py-1 fs-13" :class="item.status === 'ready' ? 'bg-success-subtle text-success' : 'bg-light text-dark'">{{ toSentenceCase(item.status) }}</span>
              </b-td>
              <b-td>{{ item.quantity }}</b-td>
              <b-td>{{currency}}{{ item.price }}</b-td>
              <b-td>{{currency}}{{ item.text }}</b-td>
              <b-td>{{currency}}{{ item.amount }}</b-td>
            </b-tr>
          </b-tbody>
        </b-table-simple>
    </b-card-body>
  </b-card>
</template>
<script setup lang="ts">
import { currency } from "@/helpers/constants";
import { toSentenceCase } from "@/helpers/change-casing";
import { productList } from "@/views/ecommerce/orders/[id]/components/data";
</script>