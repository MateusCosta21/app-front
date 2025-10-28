<template>
     <VerticalLayout title="Role Edit">
          <div class="container-xxl">
               <b-row>
                    <b-col lg="12">
                         <b-card no-body>
                              <b-card-header>
                                   <b-card-title>Roles Information</b-card-title>
                              </b-card-header>
                              <b-card-body>
                                   <b-row>
                                        <b-col lg="6">
                                             <b-form>
                                                  <b-form-group label="Roles Name" label-for="roles-name" class="mb-3">
                                                       <b-form-input type="text" id="roles-name" placeholder="Role name"
                                                            model-value="Workspace Manager" />
                                                  </b-form-group>
                                             </b-form>
                                        </b-col>
                                        <b-col lg="6">
                                             <b-form>
                                                  <div class="mb-3">
                                                       <b-form-group label="Add Workspace" label-for="workspace">
                                                            <ChoicesSelect id="role-tag" class="form-control">
                                                                 <option value="Select Workspace"></option>
                                                                 <option value="Facebook">Facebook</option>
                                                                 <option value="Slack">Slack</option>
                                                                 <option value="Zoom">Zoom</option>
                                                                 <option value="Analytics">Analytics</option>
                                                                 <option value="Meet">Meet</option>
                                                                 <option value="Mail">Mail</option>
                                                                 <option value="Strip">Strip</option>
                                                            </ChoicesSelect>
                                                       </b-form-group>
                                                  </div>
                                             </b-form>
                                        </b-col>
                                        <b-col lg="6">
                                             <div class="mb-3">
                                                  <b-form-group label="Tag" label-for="role-tag1">
                                                       <ChoicesSelect id="role-tag1" class="form-control"
                                                            v-model="multipleSelected"
                                                            :choice-options="{ removeItemButton: true }" multiple>
                                                            <option value="Manager">Manager</option>
                                                            <option value="Product">Product</option>
                                                            <option value="Data">Data</option>
                                                            <option value="Designer">Designer</option>
                                                            <option value="Supporter">Supporter</option>
                                                            <option value="System Design">System Design</option>
                                                            <option value="QA">QA</option>
                                                       </ChoicesSelect>
                                                  </b-form-group>
                                             </div>
                                        </b-col>
                                        <b-col lg="6">
                                             <b-form-group label="User Name" label-for="user-name" class="mb-3">
                                                  <b-form-input type="text" id="user-name" placeholder="Enter name"
                                                       model-value="Gaston Lapierre" />
                                             </b-form-group>
                                        </b-col>
                                        <b-col lg="6">
                                             <p>User Status </p>
                                             <div class="d-flex gap-2 align-items-center">
                                                  <b-form-radio name="flexRadioDefault" checked> Active </b-form-radio>
                                                  <b-form-radio name="flexRadioDefault"> In Active </b-form-radio>
                                             </div>
                                        </b-col>
                                   </b-row>
                              </b-card-body>
                              <b-card-footer class="border-top">
                                   <a href="#!" class="btn btn-primary">Save Change</a>
                              </b-card-footer>
                         </b-card>
                    </b-col>
               </b-row>
          </div>
     </VerticalLayout>
</template>
<script setup lang="ts">
import { ref } from "vue";
import VerticalLayout from "@/layouts/VerticalLayout.vue";
const multipleSelected = ref('Data');
</script>