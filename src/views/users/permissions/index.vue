<template>
  <VerticalLayout title="Permissions">
    <div class="container-xxl">
      <b-row>
        <b-col lg="3" v-for="(item, idx) in statistics" :key="idx">
          <StatisticsCard :item="item" />
        </b-col>
      </b-row>
      <b-row>
        <b-col xl="12">
          <b-card no-body>
            <b-card-header class="d-flex justify-content-between align-items-center">
              <div>
                <b-card-title>All Permissions List</b-card-title>
              </div>
              <b-dropdown text="This Month" size="sm" variant="outline-light" toggle-class="rounded" menu-class="dropdown-menu-end">
                <b-dropdown-item>Download</b-dropdown-item>
                <b-dropdown-item>Export</b-dropdown-item>
                <b-dropdown-item>Import</b-dropdown-item>
              </b-dropdown>
            </b-card-header>
            <div>
                <b-table-simple responsive hover class="align-middle mb-0 table-centered">
                  <b-thead class="bg-light-subtle">
                    <b-tr>
                      <b-th style="width: 20px;"><b-form-checkbox id="customCheck1" name="customCheck1" /></b-th>
                      <b-th>Name</b-th>
                      <b-th>Assigned To</b-th>
                      <b-th>Created Date & Time</b-th>
                      <b-th>Last Update</b-th>
                      <b-th>Action</b-th>
                    </b-tr>
                  </b-thead>
                  <b-tbody>
                    <b-tr v-for="(item, idx) in permissionsList" :key="idx">
                      <b-td>
                        <b-form-checkbox :id="`customCheck${idx}`" />
                      </b-td>
                      <b-td>
                        <p class="fs-15 mb-0">{{ item.name }}</p>
                      </b-td>
                      <b-td>
                        <template v-for="(assign, idx) in item.assignedTo">
                          <span class="badge py-1 px-2 fs-11"
                            :class="assign === 'Manager' ? 'bg-primary-subtle text-primary' : assign === 'Administrator' ? 'bg-info-subtle text-info' : assign === 'Developer' ? 'bg-light text-dark' : assign === 'Analyst' ? 'bg-success-subtle text-success' : 'bg-warning-subtle text-warning'">{{
                              assign }}</span>{{ ' ' }}
                        </template>
                      </b-td>
                      <b-td>{{ item.createdAt }}</b-td>
                      <b-td>{{ item.lastUpdate }}</b-td>
                      <b-td>
                        <div class="d-flex gap-2">
                          <a href="#!" class="btn btn-light btn-sm">
                            <Icon icon="solar:eye-broken" class="align-middle fs-18" />
                          </a>
                          <a href="#!" class="btn btn-soft-primary btn-sm">
                            <Icon icon="solar:pen-2-broken" class="align-middle fs-18" />
                          </a>
                          <a href="#!" class="btn btn-soft-danger btn-sm">
                            <Icon icon="solar:trash-bin-minimalistic-2-broken" class="align-middle fs-18" />
                          </a>
                        </div>
                      </b-td>
                    </b-tr>
                  </b-tbody>
                </b-table-simple>
            </div>
            <b-card-footer class="border-top">
              <nav aria-label="Page navigation example">
                <ul class="pagination justify-content-end mb-0">
                  <li class="page-item"><a class="page-link" href="javascript:void(0);">Previous</a></li>
                  <li class="page-item active"><a class="page-link" href="javascript:void(0);">1</a></li>
                  <li class="page-item"><a class="page-link" href="javascript:void(0);">2</a></li>
                  <li class="page-item"><a class="page-link" href="javascript:void(0);">3</a></li>
                  <li class="page-item"><a class="page-link" href="javascript:void(0);">Next</a></li>
                </ul>
              </nav>
            </b-card-footer>
          </b-card>
        </b-col>
      </b-row>
    </div>
  </VerticalLayout>
</template>
<script setup lang="ts">
import VerticalLayout from "@/layouts/VerticalLayout.vue";
import { Icon } from "@iconify/vue";
import { statistics, permissionsList } from "@/views/users/permissions/components/data";
import StatisticsCard from "@/views/users/permissions/components/StatisticsCard.vue";
</script>