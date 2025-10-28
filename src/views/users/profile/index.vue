<template>
  <VerticalLayout title="Profile">
    <div class="container-xxl">
      <b-row>
        <Profile />
        <PersonalInfo />
      </b-row>
      <b-row>
        <About />
        <b-col xl="4" lg="5">
          <Achievements />
          <ShareProfile />
        </b-col>
      </b-row>
      <b-row>
        <PopularFilters />
        <AskedQuestion />
      </b-row>
    </div>
  </VerticalLayout>
</template>
<script setup lang="ts">
import VerticalLayout from "@/layouts/VerticalLayout.vue";

import Profile from "@/views/users/profile/components/Profile.vue";
import PersonalInfo from "@/views/users/profile/components/PersonalInfo.vue";
import About from "@/views/users/profile/components/About.vue";
import Achievements from "@/views/users/profile/components/Achievements.vue";
import ShareProfile from "@/views/users/profile/components/ShareProfile.vue";
import PopularFilters from "@/views/users/profile/components/PopularFilters.vue";
import AskedQuestion from "@/views/users/profile/components/AskedQuestion.vue";
</script>