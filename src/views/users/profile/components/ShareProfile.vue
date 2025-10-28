<template>
  <b-card no-body class="overflow-hidden z-1">
    <b-card-body class="text-center">
      <b-card-title class="mb-2">Share your profile</b-card-title>
      <p class="text-muted">Now that your agency is created, go ahead and share it to start generating leads.</p>
      <img :src="qrcode" alt="" class="avatar-xl">
      <ul class="list-inline d-flex gap-1 my-3  align-items-center justify-content-center">
        <li class="list-inline-item">
          <a href="javascript: void(0);"
            class="btn btn-soft-primary avatar-sm d-flex align-items-center justify-content-center fs-20">
            <i class="bx bxl-facebook"></i>
          </a>
        </li>

        <li class="list-inline-item">
          <a href="javascript: void(0);"
            class="btn btn-soft-danger avatar-sm d-flex align-items-center justify-content-center fs-20">
            <i class="bx bxl-instagram"></i>
          </a>
        </li>

        <li class="list-inline-item">
          <a href="javascript: void(0);"
            class="btn btn-soft-info avatar-sm d-flex align-items-center justify-content-center  fs-20">
            <i class="bx bxl-twitter"></i>
          </a>
        </li>
        <li class="list-inline-item">
          <a href="javascript: void(0);"
            class="btn btn-soft-success avatar-sm d-flex align-items-center justify-content-center fs-20">
            <i class="bx bxl-whatsapp"></i>
          </a>
        </li>
        <li class="list-inline-item">
          <a href="javascript: void(0);"
            class="btn btn-soft-warning avatar-sm d-flex align-items-center justify-content-center fs-20">
            <i class="bx bx-envelope"></i>
          </a>
        </li>
      </ul>
      <p class="text-muted">Copy the URL below and share it with your friends:</p>
      <p class="d-flex align-items-center border p-2 rounded-2 border-dashed bg-body text-start mb-0">
        https://larkon-mileage.com <a href="#!" class="ms-auto fs-4"><i class="ti ti-copy"></i></a></p>
    </b-card-body>
  </b-card>
</template>
<script setup lang="ts">
import qrcode from '@/assets/images/qr-code.png'
</script>