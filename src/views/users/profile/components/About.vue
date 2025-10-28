<template>
     <b-col xl="8" lg="7">
          <b-card no-body>
               <b-card-header>
                    <b-card-title>About</b-card-title>
               </b-card-header>
               <b-card-body>
                    <p>I'm the model of the new Project Head Manager. I've combined a deep background in brand
                         management at blue chip CPG companies with eCommerce growth marketing at the world's biggest
                         retailer. I've run SingleFire I've created world-class campaigns; I've built digital marketing
                         organizations from the ground up. I have over 20 years' experience leading... <a href="#!"
                              class="text-primary">See more</a></p>
                    <b-card-title class="mb-2">My Approach :</b-card-title>
                    <p>When it comes to Project Head Manager, I believe in a holistic approach that combines creativity
                         with technical expertise. I start by understanding your unique vision and goals, then work
                         tirelessly to bring that vision to life. Whether you need a sleek portfolio site, an engaging
                         e-commerce platform, or anything in between, I've got you covered.</p>
                    <b-row class="g-2 mt-2 mb-4">
                         <b-col lg="6">
                              <div class="border p-3 rounded">
                                   <b-card-title>Marketing expertise</b-card-title>
                                   <div class="d-flex gap-2 flex-wrap mt-3">
                                        <span class="badge bg-body text-muted px-2 py-1 fs-12"
                                             v-for="(exp, idx) in expertise" :key="idx">#{{ exp }}</span>
                                   </div>
                                   <p class="mb-0 text-dark mt-3">Open to networking :<span
                                             class="badge bg-success-subtle text-success ms-1">Yes</span></p>
                              </div>
                         </b-col>
                         <b-col lg="6">
                              <div class="border p-3 rounded">
                                   <b-card-title>Marketing interests</b-card-title>
                                   <div class="d-flex gap-2 flex-wrap mt-3">
                                        <span class="badge bg-body text-muted px-2 py-1 fs-12"
                                             v-for="(int, idx) in interests" :key="idx">#{{ int }}</span>
                                   </div>
                                   <p class="mb-0 text-dark mt-3">Open to advising :<span
                                             class="badge bg-success-subtle text-success ms-1">Yes</span></p>
                              </div>
                         </b-col>
                    </b-row>
                    <b-card-title>My Core Skills :</b-card-title>
                    <b-row class="mt-2">
                         <b-col lg="4">
                              <div class="d-flex align-items-center justify-content-satrt gap-2">
                                   <ul class="d-flex text-warning m-0 fs-20 list-unstyled">
                                        <li>
                                             <i class="bx bxs-star"></i>
                                        </li>
                                        <li>
                                             <i class="bx bxs-star"></i>
                                        </li>
                                        <li>
                                             <i class="bx bxs-star"></i>
                                        </li>
                                        <li>
                                             <i class="bx bxs-star"></i>
                                        </li>
                                   </ul>
                                   <p class="fw-medium mb-0 text-dark fs-15">Inbound Marketing</p>
                              </div>
                         </b-col>
                         <b-col lg="4">
                              <div class="d-flex align-items-center justify-content-satrt gap-2">
                                   <ul class="d-flex text-warning m-0 fs-20 list-unstyled">
                                        <li>
                                             <i class="bx bxs-star"></i>
                                        </li>
                                        <li>
                                             <i class="bx bxs-star"></i>
                                        </li>
                                        <li>
                                             <i class="bx bxs-star"></i>
                                        </li>
                                   </ul>
                                   <p class="fw-medium mb-0 text-dark fs-15">Entrepreneurship</p>
                              </div>
                         </b-col>
                         <b-col lg="4">
                              <div class="d-flex align-items-center justify-content-satrt gap-2">
                                   <ul class="d-flex text-warning m-0 fs-20 list-unstyled">
                                        <li>
                                             <i class="bx bxs-star"></i>
                                        </li>
                                        <li>
                                             <i class="bx bxs-star"></i>
                                        </li>
                                   </ul>
                                   <p class="fw-medium mb-0 text-dark fs-15">Growth Marketing</p>
                              </div>
                         </b-col>
                    </b-row>
               </b-card-body>
          </b-card>
     </b-col>
</template>
<script setup lang="ts">
const expertise = ['Leadership', 'Advertising', 'Public-relations', 'Branding-manage'];
const interests = ['Event-marketing', 'Performance-marketing', 'Account-based-marketing'];
</script>