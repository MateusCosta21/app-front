<template>
     <b-card no-body>
          <b-card-header>
               <b-card-title>Transaction History</b-card-title>
          </b-card-header>
          <b-card-body>
               <b-table-simple responsive hover class="align-middle mb-0 table-centered">
                    <b-thead class="bg-light-subtle">
                         <b-tr>
                              <b-th>Invoice ID</b-th>
                              <b-th>Status</b-th>
                              <b-th>Total Amount</b-th>
                              <b-th>Due Date</b-th>
                              <b-th>Payment Method</b-th>
                         </b-tr>
                    </b-thead>
                    <b-tbody>
                         <b-tr v-for="(item, idx) in transactionHistory" :key="idx">
                              <b-td><a href="javascript: void(0);" class="text-body">#{{ item.id }}</a> </b-td>
                              <b-td>
                                   <span class="badge py-1 px-2"
                                        :class="item.status === 'completed' ? 'bg-success-subtle text-success' : item.status === 'cancel' ? 'bg-danger-subtle text-danger' : 'bg-primary-subtle text-primary'">
                                        {{ toSentenceCase(item.status) }}
                                   </span>
                              </b-td>
                              <b-td> {{ currency }}{{ item.total }} </b-td>
                              <b-td> {{ item.date }}</b-td>
                              <b-td v-if="item.paymentMethod"> {{ toSentenceCase(item.paymentMethod) }} </b-td>
                         </b-tr>
                    </b-tbody>
               </b-table-simple>
          </b-card-body>
          <b-card-footer class="border-top">
               <ul class="pagination pagination-rounded m-0 justify-content-end">
                    <li class="page-item">
                         <a href="#" class="page-link"><i class="bx bx-left-arrow-alt"></i></a>
                    </li>
                    <li class="page-item active">
                         <a href="#" class="page-link">1</a>
                    </li>
                    <li class="page-item">
                         <a href="#" class="page-link">2</a>
                    </li>
                    <li class="page-item">
                         <a href="#" class="page-link">3</a>
                    </li>
                    <li class="page-item">
                         <a href="#" class="page-link"><i class="bx bx-right-arrow-alt"></i></a>
                    </li>
               </ul>
          </b-card-footer>
     </b-card>
</template>
<script setup lang="ts">
import { transactionHistory } from "@/views/users/customers/[id]/components/data";
import { currency } from "@/helpers/constants";
import { toSentenceCase } from "@/helpers/change-casing";
</script>