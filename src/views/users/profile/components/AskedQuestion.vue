<template>
  <b-col lg="9">
    <b-card no-body v-for="(item, idx) in askedQuestion" :key="idx">
      <b-card-body>
        <div class="d-flex align-items-center gap-2">
          <img :src="avatar1" alt=""
            class="avatar-md rounded-circle border border-light border-3">
          <div>
            <h4 class="mb-1">Gaston Lapierre , <span class="fs-13 text-muted fw-medium ms-1">Project Head Manager .
                {{ item.date }}
              </span></h4>
            <p class="mb-0">Asked a question
              <a href="#!" class="text-primary ms-1" v-for="(tag, idx) in item.tags">#{{ tag }}</a>
            </p>
          </div>
        </div>
        <h4 class="mt-3">{{ item.question }}</h4>
        <p class="mb-0">{{ item.answer }}
          <a href="#!" class="link-primary"> See more</a>
        </p>
      </b-card-body>
      <b-card-footer class="border-top">
        <b-row>
          <b-col lg="2" cols="4">
            <a href="#!" class="text-primary d-inline-flex gap-1 align-items-center fs-14">
              <Icon icon="solar:pen-new-square-broken" class="fs-16" /> Answer
            </a>
          </b-col>
          <b-col lg="2" cols="4">
            <a href="#!" class="text-dark d-inline-flex gap-1 align-items-center fs-14">
              <Icon icon="solar:hand-shake-broken" class="fs-16" /> Thanks
            </a>
          </b-col>
          <b-col lg="2" cols="4">
            <a href="#!" class="text-dark d-inline-flex gap-1 align-items-center fs-14">
              <Icon icon="solar:lightbulb-minimalistic-broken" class="fs-16" /> Insightful
            </a>
          </b-col>
        </b-row>
      </b-card-footer>
    </b-card>
  </b-col>
</template>
<script setup lang="ts">
import { Icon } from "@iconify/vue";
import { askedQuestion } from "@/views/users/profile/components/data";
import avatar1 from "@/assets/images/users/avatar-1.jpg"
</script>