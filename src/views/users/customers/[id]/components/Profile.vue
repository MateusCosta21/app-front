<template>
  <b-card no-body class="overflow-hidden">
    <b-card-body>
      <div class="bg-primary profile-bg rounded-top p-5 position-relative mx-n3 mt-n3">
        <img :src="avatar2" alt=""
          class="avatar-lg border border-light border-3 rounded-circle position-absolute top-100 start-0 translate-middle ms-5">
      </div>
      <div class="mt-4 pt-3">
        <h4 class="mb-1"> Michael A. Miner<i class="bx bxs-badge-check text-success align-middle"></i></h4>
        <div class="mt-2">
          <a href="#!" class="link-primary fs-15">@michael_cus_2024</a>
          <p class="fs-15 mb-1 mt-1"><span class="text-dark fw-semibold">Email : </span> michaelaminer@dayrep.com</p>
          <p class="fs-15 mb-0 mt-1"><span class="text-dark fw-semibold">Phone : </span> +28 (57) 760-010-27</p>
        </div>
      </div>
    </b-card-body>
    <b-card-footer class="border-top gap-1 hstack">
      <a href="#!" class="btn btn-primary w-100">Send Message</a>
      <a href="#!" class="btn btn-light w-100">Analytics</a>
      <a href="#!"
        class="btn btn-soft-dark d-inline-flex align-items-center justify-content-center rounded avatar-sm"><i
          class='bx bx-edit-alt fs-18'></i></a>
    </b-card-footer>
  </b-card>
</template>
<script setup lang="ts">
import avatar2 from "@/assets/images/users/avatar-2.jpg"
</script>