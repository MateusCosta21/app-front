<template>
  <div class="d-flex flex-column h-100 p-3">
    <div class="d-flex flex-column flex-grow-1">
      <b-row class="h-100">
        <b-col xxl="7">
          <b-row class="align-items-center justify-content-center h-100">
            <slot />
          </b-row>
        </b-col>
        <b-col xxl="5" class="d-none d-xxl-flex">
          <b-card no-body class="h-100 mb-0 overflow-hidden">
            <div class="d-flex flex-column h-100">
              <img :src="small10" alt="" class="w-100 h-100">
            </div>
          </b-card>
        </b-col>
      </b-row>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted } from "vue";
import small10 from "@/assets/images/small/img-10.jpg";

const app = document.getElementById('app');

onMounted(() => {
  if (app) {
    app.classList.add('vh-100');
  }
  document.body.removeAttribute('style');
  document.querySelector('.offcanvas-backdrop')?.classList.remove('show');
});

onUnmounted(() => {
  if (app) {
    app.classList.remove('vh-100');
  }
});
</script>
