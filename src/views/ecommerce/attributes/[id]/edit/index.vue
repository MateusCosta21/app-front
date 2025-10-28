<template>
     <VerticalLayout title="Attribute Edit">
          <div class="container-xxl">
               <b-row>
                    <b-col lg="12">
                         <b-card no-body>
                              <b-card-header>
                                   <b-card-title>Add Attribute</b-card-title>
                              </b-card-header>
                              <b-card-body>
                                   <b-row>
                                        <b-col lg="6">
                                             <b-form>
                                                  <div class="mb-3">
                                                       <b-form-group label="Attribute Variant" label-class="text-dark"
                                                            label-for="variant-name">
                                                            <b-form-input id="variant-name" placeholder="Enter Name"
                                                                 model-value="Brand" />
                                                       </b-form-group>
                                                  </div>
                                             </b-form>
                                        </b-col>
                                        <b-col lg="6">
                                             <b-form>
                                                  <div class="mb-3">
                                                       <b-form-group label="Attribute Value" label-class="text-dark"
                                                            label-for="value-name">
                                                            <b-form-input id="value-name" placeholder="Enter Value"
                                                                 model-value="Dyson , H&M, Nike , GoPro , Huawei , Rolex , Zara , Thenorthface" />
                                                       </b-form-group>
                                                  </div>
                                             </b-form>
                                        </b-col>
                                        <b-col lg="6">
                                             <b-form>
                                                  <b-form-group label="Attribute ID" label-class="text-dark"
                                                       label-for="attribute-id">
                                                       <b-form-input id="attribute-id" placeholder="Enter ID"
                                                            model-value="BR-3922" />
                                                  </b-form-group>
                                             </b-form>
                                        </b-col>
                                        <b-col lg="6">
                                             <b-form>
                                                  <div class="">
                                                       <b-form-group label="Option" label-for="option">
                                                            <ChoicesSelect id="option" class="form-control">
                                                                 <option value="Dropdown" selected>Dropdown</option>
                                                                 <option value="Radio">Radio</option>
                                                            </ChoicesSelect>
                                                       </b-form-group>
                                                  </div>
                                             </b-form>
                                        </b-col>
                                   </b-row>
                              </b-card-body>
                              <b-card-footer class="border-top">
                                   <a href="#!" class="btn btn-primary">Edit Change</a>
                              </b-card-footer>
                         </b-card>
                    </b-col>
               </b-row>
          </div>
     </VerticalLayout>
</template>
<script setup lang="ts">
import VerticalLayout from "@/layouts/VerticalLayout.vue";
</script>