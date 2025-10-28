<template>
  <VerticalLayout title="Timeline">
    <div class="container-xxl">
      <Timeline/>
      <LeftTimeline/>
    </div>
  </VerticalLayout>
</template>

<script setup lang="ts">
import VerticalLayout from '@/layouts/VerticalLayout.vue'
import Timeline from '@/views/pages/timeline/components/Timeline.vue'
import LeftTimeline from '@/views/pages/timeline/components/LeftTimeline.vue'
</script>
