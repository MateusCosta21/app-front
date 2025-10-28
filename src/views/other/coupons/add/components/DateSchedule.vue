<template>
  <b-card no-body>
    <b-card-header>
      <b-card-title>Date Schedule</b-card-title>
    </b-card-header>
    <b-card-body>
      <b-form>
        <div class="mb-3">
          <label for="start-date" class="form-label text-dark">Start Date</label>
          <FlatPicker id="start-date" placeholder="dd-mm-yyyy" v-model="startDate" />
        </div>
      </b-form>
      <b-form>
        <div class="mb-3">
          <label for="end-date" class="form-label text-dark">End Date</label>
          <FlatPicker id="end-date" placeholder="dd-mm-yyyy" v-model="endDate" />
        </div>
      </b-form>
    </b-card-body>
  </b-card>
</template>
<script setup lang="ts">
import { ref } from "vue";

const startDate = ref();
const endDate = ref();
</script>