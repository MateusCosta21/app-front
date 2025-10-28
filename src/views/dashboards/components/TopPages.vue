<template>
  <b-col lg="4">
    <b-card no-body class="card-height-100">
      <b-card-header class="d-flex align-items-center justify-content-between gap-2">
        <b-card-title class="flex-grow-1">Top Pages</b-card-title>
        <a href="#" class="btn btn-sm btn-soft-primary">View All</a>
      </b-card-header>
      <b-table-simple responsive hover class="table-nowrap table-centered m-0">
        <b-thead class="bg-light bg-opacity-50">
          <b-tr>
            <b-th class="text-muted ps-3">Page Path</b-th>
            <b-th class="text-muted">Page Views</b-th>
            <b-th class="text-muted">Exit Rate</b-th>
          </b-tr>
        </b-thead>
        <b-tbody>
          <b-tr v-for="(item, idx) in topPages" :key="idx">
            <b-td class="ps-3"><a href="#" class="text-muted">{{ item.path }}</a></b-td>
            <b-td>{{ item.views }}</b-td>
            <b-td><span :class="`badge badge-soft-${item.badgeType}`">{{ item.exitRate }}%</span></b-td>
          </b-tr>
        </b-tbody>
      </b-table-simple>
    </b-card>
  </b-col>
</template>
<script setup lang="ts">
import { topPages } from '@/views/dashboards/data';
</script>