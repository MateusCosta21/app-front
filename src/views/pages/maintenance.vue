<template>
  <AuthLayout>
    <b-col lg="10">

      <LogoBox custom-class="auth-logo mb-3 text-center" :logo-height="24"/>

      <div class="mx-auto text-center">
        <img :src="maintenance" alt="" class="img-fluid my-3" height="700" width="700">
      </div>
      <h2 class="fw-bold text-center lh-base">We are currently performing maintenance</h2>
      <p class="text-muted text-center mt-1 mb-4">We're making the system more awesome.
        We'll be back shortly.</p>

      <div class="text-center">
        <router-link to="/" class="btn btn-primary">Back To Home</router-link>
      </div>
    </b-col>
  </AuthLayout>
</template>

<script setup lang="ts">
import AuthLayout from '@/layouts/AuthLayout.vue'
import LogoBox from '@/components/LogoBox.vue'
import maintenance from "@/assets/images/maintenance-2.png"
</script>
