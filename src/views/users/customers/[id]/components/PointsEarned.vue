<template>
  <b-col lg="6">
    <b-card no-body>
      <b-card-body class="text-center">
        <img :src="userProfile" alt="" class="img-fluid">
        <h4><i class='bx bxs-coin-stack text-primary'></i> 3,764 <span class="text-muted fw-medium">Points Earned</span>
        </h4>
        <p class="mb-0">Collect reward points with each purchase.</p>
      </b-card-body>
      <b-card-footer class="border-top gap-1 hstack">
        <a href="#!" class="btn btn-primary w-100">Earn Point</a>
        <a href="#!" class="btn btn-light w-100">View Items</a>
      </b-card-footer>
    </b-card>
  </b-col>
</template>
<script setup lang="ts">
import userProfile from "@/assets/images/user-profile.png"
</script>