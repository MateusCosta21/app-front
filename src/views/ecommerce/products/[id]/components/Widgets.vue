<template>
  <b-row>
    <b-col lg="12">
      <b-card no-body class="bg-light-subtle">
        <b-card-body>
          <b-row>
            <b-col lg="3" v-for="(item, idx) in infoWidgets" :key="idx">
              <WidgetCard :item="item" />
            </b-col>
          </b-row>
        </b-card-body>
      </b-card>
    </b-col>
  </b-row>
</template>
<script setup lang="ts">
import { infoWidgets } from '@/views/ecommerce/products/[id]/components/data';
import WidgetCard from '@/views/ecommerce/products/[id]/components/WidgetCard.vue';
</script>