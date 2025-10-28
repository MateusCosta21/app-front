<template>
  <VerticalLayout title="Help Center">
    <div class="container-xxl">
      <b-row class="justify-content-center">
        <b-col lg="12">
          <b-card no-body class="overflow-hidden" :style="`background: url(${smallImg2})`">
            <div class="position-absolute top-0 end-0 bottom-0 start-0 bg-dark opacity-75"></div>
            <b-card-body>
              <b-row class="justify-content-center">
                <b-col lg="7" class="text-center">
                  <h3 class="text-white">Help Center</h3>
                  <p class="text-white-50">How can we help you ?</p>
                  <div class="search-bar">
                    <span><i class="bx bx-search-alt"></i></span>
                    <input type="search" class="form-control rounded-pill bg-white border-0" id="search" placeholder="Search ...">
                  </div>
                </b-col>
              </b-row>
            </b-card-body>
          </b-card>
        </b-col>
      </b-row>
      <b-row>
        <b-col lg="4" v-for="(item, idx) in helpCenter" :key="idx">
          <b-card no-body>
            <b-card-body>
              <div class="avatar bg-primary-subtle d-flex align-items-center justify-content-center rounded mb-2">
                <Icon :icon="item.icon" class="fs-24 text-primary" />
              </div>
              <h4 class="mt-3">{{ item.title }}</h4>
              <p>{{ item.description }}</p>
              <div class="d-flex align-items-center gap-2">
                <img :src="item.image" alt="user img" class="avatar-sm rounded-circle">
                <p class="mb-0">by {{ item.author }}</p>
                <div class="vr bg-dark-subtle h-75 my-auto"></div>
                <a href="#!" class="link-primary" @click="modal = !modal">
                  {{ item.videoCount }} Video
                </a>
              </div>
            </b-card-body>
          </b-card>
        </b-col>
      </b-row>

      <b-modal v-model="modal" title="Show Video" title-class="fs-18" header-class="border-bottom" footer-class="p-2"
        ok-title="More Video" ok-only centered>
        <b-card-title>Getting Started with Larkon</b-card-title>
        <b-row class="g-2 mt-2">
          <b-col lg="6">
            <div class="ratio ratio-16x9">
              <iframe src="https://www.youtube.com/embed/PrUxWZiQfy4?autohide=0&amp;showinfo=0&amp;controls=0" class="rounded"></iframe>
            </div>
          </b-col>
          <b-col lg="6">
            <div class="ratio ratio-16x9">
              <iframe width="560" height="315" src="https://www.youtube.com/embed/D89Dgg32yLk?si=hxvuTzNEzCyfuBN1" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" class="rounded" allowfullscreen></iframe>
            </div>
          </b-col>
          <b-col lg="6">
            <div class="ratio ratio-16x9">
              <iframe width="560" height="315" src="https://www.youtube.com/embed/qBpY4MJt6lc?si=LXHNQxR1XHEt_5VT" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen class="rounded"></iframe>
            </div>
          </b-col>
          <b-col lg="6">
            <div class="ratio ratio-16x9">
              <iframe width="560" height="315" src="https://www.youtube.com/embed/wEw4A7CcSWU?si=BWA7J4IpWkiYvypk" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen class="rounded"></iframe>
            </div>
          </b-col>
        </b-row>
      </b-modal>
    </div>
  </VerticalLayout>
</template>

<script setup lang="ts">
import VerticalLayout from "@/layouts/VerticalLayout.vue";
import { ref } from "vue";
import { Icon } from '@iconify/vue';
import { helpCenter } from "@/views/support/components/data";

import smallImg2 from "@/assets/images/small/img-2.jpg";

const modal = ref(false);
</script>