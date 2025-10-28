<template>
  <VerticalLayout title="Attribute List">
    <div class="container-xxl">
      <b-row>
        <b-col xl="12">
          <b-card no-body>
            <b-card-header class="d-flex justify-content-between align-items-center">
              <div>
                <b-card-title>All Attribute List</b-card-title>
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
                    <b-th style="width: 20px;"><b-form-checkbox id="customCheck1" /></b-th>
                    <b-th>ID</b-th>
                    <b-th>Variant</b-th>
                    <b-th>Value</b-th>
                    <b-th>Option</b-th>
                    <b-th>Created On</b-th>
                    <b-th>Published</b-th>
                    <b-th>Action</b-th>
                  </b-tr>
                </b-thead>
                <b-tbody>
                  <b-tr v-for="(item, idx) in attributeListData" :key="idx">
                    <b-td> <b-form-checkbox :id="`customCheck${idx}`" /> </b-td>
                    <b-td>{{ item.id }}</b-td>
                    <b-td>{{ item.variant }}</b-td>
                    <b-td>{{ item.value }}</b-td>
                    <b-td>{{ item.option }}</b-td>
                    <b-td>{{ moment(item.date).format("DD MMM YYYY") }}</b-td>
                    <b-td> <b-form-checkbox switch :id="`customCheck${idx}`" :checked="!item.defaultCheck" /> </b-td>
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
import { Icon } from '@iconify/vue';
import moment from 'moment';
import { attributeListData } from '@/views/ecommerce/attributes/list/components/data';
</script>