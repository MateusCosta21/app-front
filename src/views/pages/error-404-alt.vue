<template>
  <VerticalLayout title="404 Alt">
    <div class="container-xxl">
      <b-row class="align-items-center justify-content-center">
        <b-col xl="5">
          <b-card no-body>
            <b-card-body class="px-3 py-4">
              <b-row class="align-items-center justify-content-center h-100">
                <b-col lg="10">
                  <div class="mx-auto text-center">
                    <img :src="error404" alt="" class="img-fluid my-3">
                  </div>
                  <h3 class="fw-bold text-center lh-base">Ooops! The Page You're Looking For Was Not Found</h3>
                  <p class="text-muted text-center mt-1 mb-4">Sorry, we couldn't find the page you were looking for. We
                    suggest that you return to main sections</p>
                  <div class="text-center">
                    <router-link to="/" class="btn btn-primary">Back To Home</router-link>
                  </div>
                </b-col>
              </b-row>
            </b-card-body>
          </b-card>
        </b-col>
      </b-row>
    </div>
  </VerticalLayout>
</template>

<script setup lang="ts">
import VerticalLayout from '@/layouts/VerticalLayout.vue'
import error404 from "@/assets/images/404-error.png"
</script>
