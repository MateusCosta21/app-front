<template>
  <AuthLayout>
    <b-col lg="6" class="py-lg-5">
      <div class="d-flex flex-column h-100 justify-content-center">

        <LogoBox custom-class="auth-logo mb-4" :logo-height="24"/>

        <h2 class="fw-bold fs-24">Reset Password</h2>

        <p class="text-muted mt-1 mb-4">Enter your email address and we'll send you an email with instructions to reset
          your password.</p>

        <div>
          <b-form class="authentication-form">
            <b-form-group label="Email" class="mb-3">
              <b-form-input type="email" id="example-email" placeholder="Enter your email"/>
            </b-form-group>

            <div class="mb-1 text-center d-grid">
              <b-button variant="primary" type="submit">Reset Password</b-button>
            </div>
          </b-form>
        </div>

        <p class="mt-5 text-danger text-center">Back to
          <router-link :to="{name:'auth.sign-in'}" class="text-dark fw-bold ms-1">Sign
            In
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
