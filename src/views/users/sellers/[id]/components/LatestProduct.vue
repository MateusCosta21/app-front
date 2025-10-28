<template>
  <b-col lg="8">
    <b-card no-body>
      <b-card-header class="d-flex justify-content-between align-items-center border-0 pb-1">
        <div>
          <b-card-title>Latest Added Product</b-card-title>
        </div>
        <b-dropdown text="This Month" size="sm" variant="outline-light" toggle-class="rounded"
          menu-class="dropdown-menu-end">
          <b-dropdown-item>Download</b-dropdown-item>
          <b-dropdown-item>Export</b-dropdown-item>
          <b-dropdown-item>Import</b-dropdown-item>
        </b-dropdown>
      </b-card-header>
      <b-card-body class="pt-1 pb-2">
        <b-table-simple responsive hover class="align-middle mb-0 table-centered">
          <b-thead class="bg-light-subtle">
            <b-tr>
              <b-th style="width: 20px;"><b-form-checkbox id="customCheck1" name="customCheck1" /></b-th>
              <b-th>Product Name & Size</b-th>
              <b-th>Tag ID</b-th>
              <b-th>Category</b-th>
              <b-th>Add Date</b-th>
              <b-th>Items Published</b-th>
            </b-tr>
          </b-thead>
          <b-tbody>
            <b-tr v-for="(item, idx) in latestProduct" :key="idx">
              <b-td>
                <b-form-checkbox :id="`customCheck${idx}`" />
              </b-td>
              <b-td>
                <div class="d-flex align-items-center gap-2">
                  <div class="rounded bg-light avatar-md d-flex align-items-center justify-content-center">
                    <img :src="item.img" alt="" class="avatar-md">
                  </div>
                  <div>
                    <a href="#!" class="text-dark fw-medium fs-15">{{ item.name }}</a>
                    <p class="text-muted mb-0 mt-1 fs-13"><span>Variants : </span> {{ item.variant }}</p>
                  </div>
                </div>
              </b-td>
              <b-td>{{ item.id }}</b-td>
              <b-td>{{ item.category }}</b-td>
              <b-td>{{ item.date }}</b-td>
              <b-td>
                <span class="badge p-1 fs-12 me-1" :class="item.published === 'published' ? 'bg-success-subtle text-success' : item.published === 'draft' ? 'bg-danger-subtle text-danger' : 'bg-light text-dark'">
                  <i class="bx me-1" :class="item.published === 'published' ? 'bx-check-double align-text-top fs-14' : item.published === 'draft' ? 'bx-time-five align-text-top fs-14' : 'bxs-circle align-middle fs-10'"></i> {{ toSentenceCase(item.published) }}
                </span>
              </b-td>
            </b-tr>
          </b-tbody>
        </b-table-simple>
      </b-card-body>
    </b-card>
  </b-col>
</template>
<script setup lang="ts">
import { latestProduct } from "@/views/users/sellers/[id]/components/data";
import { toSentenceCase } from "@/helpers/change-casing";
</script>