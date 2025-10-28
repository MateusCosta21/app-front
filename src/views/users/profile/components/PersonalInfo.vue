<template>
     <b-col xl="3" lg="4">
          <b-card no-body>
               <b-card-header>
                    <b-card-title>Personal Information</b-card-title>
               </b-card-header>
               <b-card-body>
                    <div class="">
                         <div class="d-flex align-items-center gap-2 mb-2">
                              <div class="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                                   <Icon icon="solar:backpack-bold-duotone" class="fs-20 text-secondary" />
                              </div>
                              <p class="mb-0 fs-14">Project Head Manager</p>
                         </div>
                         <div class="d-flex align-items-center gap-2 mb-2">
                              <div class="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                                   <Icon icon="solar:square-academic-cap-2-bold-duotone" class="fs-20 text-secondary" />
                              </div>
                              <p class="mb-0 fs-14">Went to <span class="text-dark fw-semibold">Oxford
                                        International</span></p>
                         </div>
                         <div class="d-flex align-items-center gap-2 mb-2">
                              <div class="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                                   <Icon icon="solar:map-point-bold-duotone" class="fs-20 text-secondary" />
                              </div>
                              <p class="mb-0 fs-14">Lives in <span class="text-dark fw-semibold">Pittsburgh, PA
                                        15212</span></p>
                         </div>
                         <div class="d-flex align-items-center gap-2 mb-2">
                              <div class="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                                   <Icon icon="solar:users-group-rounded-bold-duotone" class="fs-20 text-secondary" />
                              </div>
                              <p class="mb-0 fs-14">Followed by <span class="text-dark fw-semibold">16.6k People</span>
                              </p>
                         </div>
                         <div class="d-flex align-items-center gap-2 mb-2">
                              <div class="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                                   <Icon icon="solar:letter-bold-duotone" class="fs-20 text-secondary" />
                              </div>
                              <p class="mb-0 fs-14">Email <a href="#!"
                                        class="text-primary fw-semibold">hello@dundermuffilin.com</a></p>
                         </div>
                         <div class="d-flex align-items-center gap-2 mb-2">
                              <div class="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                                   <Icon icon="solar:link-bold-duotone" class="fs-20 text-secondary" />
                              </div>
                              <p class="mb-0 fs-14">Website <a href="#!"
                                        class="text-primary fw-semibold">www.larkon.co</a></p>
                         </div>
                         <div class="d-flex align-items-center gap-2 mb-2">
                              <div class="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                                   <Icon icon="solar:global-bold-duotone" class="fs-20 text-secondary" />
                              </div>
                              <p class="mb-0 fs-14">Language <span class="text-dark fw-semibold">English , Spanish ,
                                        German</span></p>
                         </div>

                         <div class="d-flex align-items-center gap-2">
                              <div class="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                                   <Icon icon="solar:check-circle-bold-duotone" class="fs-20 text-secondary" />
                              </div>
                              <p class="mb-0 fs-14">Status <span
                                        class="badge bg-success-subtle text-success ms-1">Active</span></p>
                         </div>
                         <div class="mt-2">
                              <a href="#!" class="text-primary">View More</a>
                         </div>
                    </div>
               </b-card-body>
          </b-card>
     </b-col>
</template>
<script setup lang="ts">
import { Icon } from "@iconify/vue";
</script>