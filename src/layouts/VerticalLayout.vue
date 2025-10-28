<template>
  <div class="wrapper">
    <TopBar :title="title"/>
    <LeftSideBar/>
    <div class="page-content">
        <slot/>
      <Footer/>
      <RightSideBar/>
    </div>
  </div>
</template>

<script setup lang="ts">
import TopBar from "@/layouts/partials/TopBar.vue";
import Footer from "@/layouts/partials/Footer.vue";
import LeftSideBar from "@/layouts/partials/LeftSideBar.vue";
import RightSideBar from "@/layouts/partials/RightSideBar.vue";

defineProps({
  title: {
    type: String,
    required: true
  }
})
</script>