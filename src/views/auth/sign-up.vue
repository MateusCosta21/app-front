<template>
  <AuthLayout>
    <b-col lg="6" class="py-lg-5">
      <div class="d-flex flex-column h-100 justify-content-center">
        <LogoBox custom-class="auth-logo mb-4" :logo-height="24"/>

        <h2 class="fw-bold fs-24">Sign Up</h2>
        <p class="text-muted mt-1 mb-4">New to our platform? Sign up now! It only takes a minute.</p>

        <div class="mb-4">
          <b-form class="authentication-form">
            <b-form-group label="Name" class="mb-3">
              <b-form-input type="text" id="example-name" placeholder="Enter your name"/>
            </b-form-group>

            <b-form-group label="Email" class="mb-3">
              <b-form-input type="email" id="example-email" placeholder="Enter your email"/>
            </b-form-group>

            <b-form-group label="Password" class="mb-3">
              <b-form-input type="password" id="example-password" name="password" placeholder="Enter your password"/>
            </b-form-group>

            <div class="mb-3">
              <b-form-checkbox>I accept Terms and Condition</b-form-checkbox>
            </div>

            <div class="mb-1 text-center d-grid">
              <b-button variant="soft-primary" type="submit"> Sign Up</b-button>
            </div>
          </b-form>

          <p class="mt-3 fw-semibold no-span">OR sign with</p>

          <SignWithOptions/>
        </div>

        <p class="mt-auto text-danger text-center">I already have an account
          <router-link :to="{name:'auth.sign-in'}" class="text-dark fw-bold ms-1"> Sign In </router-link>
        </p>
      </div>
    </b-col>
  </AuthLayout>
</template>

<script setup lang="ts">
import AuthLayout from '@/layouts/AuthLayout.vue'
import LogoBox from '@/components/LogoBox.vue'
import SignWithOptions from '@/views/auth/components/SignWithOptions.vue'
</script>
