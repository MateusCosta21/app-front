<template>
     <b-row>
          <b-col xl="6" md="6">
               <b-card no-body>
                    <b-card-body>
                         <div class="text-center">
                              <b-card-title tag="h5" class="mb-0 text-dark fw-medium">Orders</b-card-title>
                              <div class="avatar-md bg-light bg-opacity-50 rounded mx-auto my-3">
                                   <div class="avatar-title">
                                        <Icon icon="solar:cart-4-broken" class="fs-32 text-primary" />
                                   </div>
                              </div>
                              <h4 class="text-dark fw-medium">458</h4>

                              <p class="text-muted">60% Target</p>

                              <b-progress class="mt-2" style="height: 10px;">
                                   <b-progress-bar variant="primary" :value="60" striped animated />
                              </b-progress>
                         </div>
                    </b-card-body>
                    <b-card-footer class="border-top">
                         <a href="#!" class="link-dark fw-medium">View More <i class="bx bx-right-arrow-alt"></i></a>
                    </b-card-footer>
               </b-card>
          </b-col>

          <b-col xl="6" md="6">
               <b-card no-body>
                    <b-card-body>
                         <div class="text-center">
                              <b-card-title tag="h5" class="mb-0 text-dark fw-medium">Users</b-card-title>
                              <div class="avatar-md bg-light bg-opacity-50 rounded mx-auto my-3">
                                   <div class="avatar-title">
                                        <Icon icon="solar:user-plus-broken" class="fs-32 text-success" />
                                   </div>
                              </div>
                              <h4 class="text-dark fw-medium">870</h4>

                              <p class="text-muted">80% Target</p>

                              <b-progress class="mt-2" style="height: 10px;">
                                   <b-progress-bar variant="success" :value="80" striped animated />
                              </b-progress>
                         </div>
                    </b-card-body>
                    <b-card-footer class="border-top">
                         <a href="#!" class="link-dark fw-medium">View More <i class="bx bx-right-arrow-alt"></i></a>
                    </b-card-footer>
               </b-card>
          </b-col>
     </b-row>
</template>
<script setup lang="ts">
import { Icon } from "@iconify/vue";
</script>