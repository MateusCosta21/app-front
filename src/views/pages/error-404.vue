<template>
  <AuthLayout>
    <b-col lg="10">
      <LogoBox custom-class="auth-logo mb-3 text-center" :logo-height="24"/>
      <div class="mx-auto text-center">
        <img :src="error404" alt="" class="img-fluid my-3">
      </div>
      <h2 class="fw-bold text-center lh-base">Ooops! The Page You're Looking For Was Not Found</h2>
      <p class="text-muted text-center mt-1 mb-4">Sorry, we couldn't find the page you were looking for. We suggest that
        you return to main sections</p>
      <div class="text-center">
        <router-link to="/" class="btn btn-primary">Back To Home</router-link>
      </div>
    </b-col>
  </AuthLayout>
</template>

<script setup lang="ts">
import AuthLayout from '@/layouts/AuthLayout.vue'
import LogoBox from '@/components/LogoBox.vue'
import error404 from "@/assets/images/404-error.png"
</script>
