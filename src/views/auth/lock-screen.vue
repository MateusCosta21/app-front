<template>
  <AuthLayout>
    <b-col lg="6" class="py-lg-5">
      <div class="d-flex flex-column h-100 justify-content-center">

        <LogoBox custom-class="auth-logo mb-4" :logo-height="24"/>

        <h2 class="fw-bold fs-24">Hi ! Gaston</h2>

        <p class="text-muted mt-1 mb-4">Enter your password to access the admin.</p>

        <div class="mb-5">
          <b-form class="authentication-form">
            <b-form-group class="mb-3">
              <b-form-input type="password" id="example-password" name="password" placeholder="Enter your password"/>
            </b-form-group>

            <div class="mb-1 text-center d-grid">
              <b-button variant="primary" type="submit">Sign In</b-button>
            </div>
          </b-form>
        </div>

        <p class="text-danger text-center">Not you? return
          <router-link :to="{name:'auth.sign-up'}" class="text-dark fw-bold ms-1">Sign
            Up
          </router-link>
        </p>
      </div>
    </b-col>
  </AuthLayout>
</template>

<script setup lang="ts">
import AuthLayout from '@/layouts/AuthLayout.vue'
import LogoBox from '@/components/LogoBox.vue'
</script>
