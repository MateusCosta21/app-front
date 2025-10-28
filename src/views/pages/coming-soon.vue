<template>
  <AuthLayout>
    <b-col lg="8">

      <LogoBox custom-class="auth-logo mb-3 text-center" :logo-height="24"/>

      <div class="mx-auto text-center">
        <img :src="comingSoon" alt="" class="h-auto my-3" style="max-width: 80%;">
      </div>

      <b-row class="text-center my-4">
        <b-col class="border-end">
          <h3 id="days" class="fw-bold fs-35">{{ days }}</h3>
          <p class="text-uppercase fw-semibold mb-0">Days</p>
        </b-col>
        <b-col class="border-end">
          <h3 id="hours" class="fw-bold fs-35">{{ hours }}</h3>
          <p class="text-uppercase fw-semibold mb-0">Hours</p>
        </b-col>
        <b-col class="border-end">
          <h3 id="minutes" class="fw-bold fs-35">{{ minutes }}</h3>
          <p class="text-uppercase fw-semibold mb-0">Minutes</p>
        </b-col>
        <b-col>
          <h3 id="seconds" class="fw-bold fs-35">{{ seconds }}</h3>
          <p class="text-uppercase fw-semibold mb-0">Seconds</p>
        </b-col>
      </b-row>
      <p class="text-muted text-center mt-1 mb-4">Exciting news is on the horizon! We're thrilled to announce that
        something incredible is coming your way very soon. Our team has been hard at work behind the scenes,
        crafting something special just for you.</p>
      <div class="text-center">
        <router-link to="/" class="btn btn-primary">Back To Home</router-link>
      </div>
    </b-col>
  </AuthLayout>
</template>

<script setup lang="ts">
import AuthLayout from '@/layouts/AuthLayout.vue'
import LogoBox from '@/components/LogoBox.vue'
import comingSoon from "@/assets/images/coming-soon.png"
import {ref, onMounted} from "vue"

const currentDate = new Date()
const countDown = currentDate.setDate(currentDate.getDate() + 5)
const timeRemaining = ref(countDown - currentDate.getTime())

const updateCountdown = () => {
  timeRemaining.value = countDown - new Date().getTime()
}

const days = ref(0)
const hours = ref(0)
const minutes = ref(0)
const seconds = ref(0)

const calculateTime = () => {
  days.value = Math.floor(timeRemaining.value / (1000 * 60 * 60 * 24))
  hours.value = Math.floor((timeRemaining.value % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
  minutes.value = Math.floor((timeRemaining.value % (1000 * 60 * 60)) / (1000 * 60))
  seconds.value = Math.floor((timeRemaining.value % (1000 * 60)) / 1000)
}

onMounted(() => {
  const intervalId = setInterval(() => {
    updateCountdown()
    calculateTime()
  }, 1000)

  return () => clearInterval(intervalId)
})
</script>
