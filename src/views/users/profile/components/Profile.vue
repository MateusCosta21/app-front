<template>
  <b-col xl="9" lg="8">
    <b-card no-body class="overflow-hidden">
      <b-card-body>
        <div class="bg-primary profile-bg rounded-top position-relative mx-n3 mt-n3">
          <img :src="avatar1" alt=""
            class="avatar-xl border border-light border-3 rounded-circle position-absolute top-100 start-0 translate-middle ms-5">
        </div>
        <div class="mt-5 d-flex flex-wrap align-items-center justify-content-between">
          <div>
            <h4 class="mb-1">Gaston Lapierre <i class='bx bxs-badge-check text-success align-middle'></i></h4>
            <p class="mb-0">Project Head Manager</p>
          </div>
          <div class="d-flex align-items-center gap-2 my-2 my-lg-0">
            <a href="#!" class="btn btn-info"><i class='bx bx-message-dots'></i> Message</a>
            <a href="#!" class="btn btn-outline-primary"><i class="bx bx-plus"></i> Follow</a>
            <b-dropdown variant="link" toggle-class="arrow-none card-drop p-0 m-0" menu-class="dropdown-menu-end">
              <template #button-content>
                <Icon icon="solar:menu-dots-bold" class="fs-20 align-middle text-muted" />
              </template>
              <b-dropdown-item>Download</b-dropdown-item>
              <b-dropdown-item>Export</b-dropdown-item>
              <b-dropdown-item>Import</b-dropdown-item>
            </b-dropdown>
          </div>
        </div>
        <b-row class="mt-3 gy-2">
          <b-col lg="2" cols="6">
            <div class="d-flex align-items-center gap-2 border-end">
              <div class="">
                <Icon icon="solar:clock-circle-bold-duotone" class="fs-28 text-primary" />
              </div>
              <div>
                <h5 class="mb-1">3+ Years Job</h5>
                <p class="mb-0">Experience</p>
              </div>
            </div>
          </b-col>
          <b-col lg="2" cols="6">
            <div class="d-flex align-items-center gap-2 border-end">
              <div class="">
                <Icon icon="solar:cup-star-bold-duotone" class="fs-28 text-primary" />
              </div>
              <div>
                <h5 class="mb-1">5 Certificate</h5>
                <p class="mb-0">Achieved</p>
              </div>
            </div>
          </b-col>
          <b-col lg="2" cols="6">
            <div class="d-flex align-items-center gap-2">
              <div class="">
                <Icon icon="solar:notebook-bold-duotone" class="fs-28 text-primary" />
              </div>
              <div>
                <h5 class="mb-1">2 Internship</h5>
                <p class="mb-0">Completed</p>
              </div>
            </div>
          </b-col>
        </b-row>
      </b-card-body>
    </b-card>
  </b-col>
</template>
<script setup lang="ts">
import { Icon } from "@iconify/vue";
import avatar1 from "@/assets/images/users/avatar-1.jpg";
</script>