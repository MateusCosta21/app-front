<template>
  <VerticalLayout title="Roles List">
    <div class="container-xxl">
      <b-card no-body class="overflow-hiddenCoupons">
        <b-card-body class="p-0">
          <b-table-simple responsive hover class="align-middle mb-0 table-centered">
            <b-thead class="bg-light-subtle">
              <b-tr>
                <b-th>Role</b-th>
                <b-th>Workspace</b-th>
                <b-th>Tags</b-th>
                <b-th>Users</b-th>
                <b-th>Status</b-th>
                <b-th>Action</b-th>
              </b-tr>
            </b-thead>
            <b-tbody>
              <b-tr v-for="(item, idx) in roleList" :key="idx">
                <b-td>{{ item.role }}</b-td>
                <b-td>
                  <template v-if="item.workspace">
                    <img :src="item.workspace.logo" class="avatar-xs rounded-circle me-1" alt="...">
                    {{ item.workspace.name }}
                  </template>
                  <a href="#!" class="link-primary" v-else>+ Add Workspace</a>
                </b-td>
                <b-td>
                  <template v-for="(tag, idx) in item.tags">
                    <span class="badge bg-light-subtle text-muted border py-1 px-2">{{ tag }}</span>{{ ' ' }}
                  </template>
                </b-td>
                <b-td>
                  <div class="avatar-group" v-if="item.users">
                    <div class="avatar" v-for="(user, idx) in item.users" :key="idx">
                      <img :src="user.img" alt="" class="rounded-circle avatar-sm" v-if="user.img">
                      <span
                        :class="`avatar-sm d-flex align-items-center justify-content-center bg-${user.variant}-subtle text-${user.variant} rounded-circle fw-bold shadow`"
                        v-else> {{ user.text }} </span>
                    </div>
                  </div>
                  <a href="#!" class="link-primary" v-else>+ Add User</a>
                </b-td>
                <b-td>
                  <div class="form-check form-switch">
                    <input class="form-check-input" type="checkbox" role="switch" id="flexSwitchCheckChecked1"
                      :checked="item.status" />
                  </div>
                </b-td>
                <b-td>
                  <div class="d-flex gap-2">
                    <a href="#!" class="btn btn-light btn-sm">
                      <Icon icon="solar:eye-broken" class="align-middle fs-18" />
                    </a>
                    <router-link :to="`/role/${idx + 1001}/edit`" class="btn btn-soft-primary btn-sm">
                      <Icon icon="solar:pen-2-broken" class="align-middle fs-18" />
                    </router-link>
                    <a href="#!" class="btn btn-soft-danger btn-sm">
                      <Icon icon="solar:trash-bin-minimalistic-2-broken" class="align-middle fs-18" />
                    </a>
                  </div>
                </b-td>
              </b-tr>
            </b-tbody>
          </b-table-simple>
        </b-card-body>
        <b-row class="g-0 align-items-center justify-content-between text-center text-sm-start p-3 border-top">
          <div class="col-sm">
            <div class="text-muted">
              Showing <span class="fw-semibold">10</span> of <span class="fw-semibold">59</span> Results
            </div>
          </div>
          <div class="col-sm-auto mt-3 mt-sm-0">
            <ul class="pagination  m-0">
              <li class="page-item">
                <a href="#" class="page-link"><i class='bx bx-left-arrow-alt'></i></a>
              </li>
              <li class="page-item active">
                <a href="#" class="page-link">1</a>
              </li>
              <li class="page-item">
                <a href="#" class="page-link">2</a>
              </li>
              <li class="page-item">
                <a href="#" class="page-link">3</a>
              </li>
              <li class="page-item">
                <a href="#" class="page-link"><i class='bx bx-right-arrow-alt'></i></a>
              </li>
            </ul>
          </div>
        </b-row>
      </b-card>
    </div>
  </VerticalLayout>
</template>
<script setup lang="ts">
import VerticalLayout from "@/layouts/VerticalLayout.vue";
import { Icon } from "@iconify/vue";
import { roleList } from '@/views/users/roles/list/components/data';
</script>