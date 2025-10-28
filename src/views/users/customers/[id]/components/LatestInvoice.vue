<template>
     <b-card no-body>
          <b-card-header class="border-bottom border-dashed">
               <div class="d-flex align-items-center gap-2">
                    <div class="d-block">
                         <b-card-title class="mb-1">Latest Invoice</b-card-title>
                         <p class="mb-0 text-muted">Total 234 file, 2.5GB space used</p>
                    </div>
                    <div class="ms-auto">
                         <a href="#!" class="btn btn-primary btn-sm">View All</a>
                    </div>
               </div>
          </b-card-header>
          <b-card-body>
               <template v-for="(item, idx) in latestInvoice" :key="idx">
                    <div class="d-flex p-2 rounded align-items-center gap-2 bg-light-subtle"
                         :class="{ 'mt-2': idx, 'mb-1': latestInvoice.length - 1 === idx }">
                         <div
                              class="avatar bg-primary-subtle d-flex align-items-center justify-content-center rounded-circle">
                              <Icon icon="solar:file-download-bold" class="text-primary fs-3" />
                         </div>
                         <div class="d-block">
                              <a href="#!" class="text-dark fw-medium">Invoice Id #{{ item.id }}</a>
                              <p class="text-muted mb-0 fs-13">{{ item.date }}</p>
                         </div>
                         <div class="ms-auto text-end">
                              <b-dropdown variant="link" toggle-class="arrow-none card-drop p-0"
                                   menu-class="dropdown-menu-end">
                                   <template #button-content>
                                        <i class="ti ti-dots-vertical"></i>
                                   </template>
                                   <b-dropdown-item>Download</b-dropdown-item>
                                   <b-dropdown-item>Share</b-dropdown-item>
                              </b-dropdown>
                         </div>
                    </div>
               </template>
          </b-card-body>
     </b-card>
</template>
<script setup lang="ts">
import { Icon } from "@iconify/vue";
import { latestInvoice } from "@/views/users/customers/[id]/components/data";
</script>