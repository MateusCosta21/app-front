<template>
     <b-card no-body>
          <b-card-header>
               <b-card-title>Seller Information</b-card-title>
          </b-card-header>
          <b-card-body>
               <b-row>
                    <b-col lg="6">
                         <b-form>
                              <b-form-group label="Brand Title" label-for="brand-title" class="mb-3">
                                   <b-form-input type="text" id="brand-title" placeholder="Enter Title"
                                        model-value="ZARA International" />
                              </b-form-group>
                         </b-form>
                    </b-col>
                    <b-col lg="6">
                         <b-form>
                              <b-form-group label="Product Categories" label-for="product-categories">
                                   <ChoicesSelect id="product-categories" class="form-control">
                                        <option value="">Choose a categories</option>
                                        <option value="Fashion">Fashion</option>
                                        <option value="Electronics">Electronics</option>
                                        <option value="Footwear">Footwear</option>
                                        <option value="Sportswear">Sportswear</option>
                                        <option value="Watches">Watches</option>
                                        <option value="Furniture">Furniture</option>
                                        <option value="Appliances">Appliances</option>
                                        <option value="Headphones">Headphones</option>
                                        <option value="Other Accessories">Other Accessories</option>
                                   </ChoicesSelect>
                              </b-form-group>
                         </b-form>
                    </b-col>
                    <b-col lg="6">
                         <b-form>
                              <b-form-group label="Brand Link" label-for="brand-link" class="mb-3">
                                   <b-form-input type="text" id="brand-link" placeholder="www.****"
                                        model-value="www.zarafashion.co" />
                              </b-form-group>
                         </b-form>
                    </b-col>
                    <b-col lg="6">
                         <b-form>
                              <b-form-group label="Location" label-for="seller-number">
                                   <b-input-group class="mb-3">
                                        <template #prepend>
                                             <b-input-group-text class="fs-20">
                                                  <Icon icon="solar:point-on-map-bold-duotone" class="fs-18" />
                                             </b-input-group-text>
                                        </template>
                                        <b-form-input placeholder="Add Address"
                                             model-value="4604 , Philli Lane Kiowa IN 47404" />
                                   </b-input-group>
                              </b-form-group>
                         </b-form>
                    </b-col>
                    <b-col lg="6">
                         <b-form>
                              <b-form-group label="Email" label-for="seller-email">
                                   <b-input-group class="mb-3">
                                        <template #prepend>
                                             <b-input-group-text class="fs-20">
                                                  <Icon icon="solar:letter-bold-duotone" class="fs-18" />
                                             </b-input-group-text>
                                        </template>
                                        <b-form-input type="email" placeholder="Add Email"
                                             model-value="zarafashionworld@dayrep.com" />
                                   </b-input-group>
                              </b-form-group>
                         </b-form>
                    </b-col>
                    <b-col lg="6">
                         <b-form>
                              <b-form-group label="Phone Number" label-for="seller-number">
                                   <b-input-group class="mb-3">
                                        <template #prepend>
                                             <b-input-group-text class="fs-20">
                                                  <Icon icon="solar:outgoing-call-rounded-bold-duotone" class="fs-20" />
                                             </b-input-group-text>
                                        </template>
                                        <b-form-input placeholder="Phone number" model-value="+243 812-801-9335" />
                                   </b-input-group>
                              </b-form-group>
                         </b-form>
                    </b-col>
                    <b-col lg="12">
                         <label for="customRange1" class="form-label">Yearly Revenue</label>
                         <!-- <div id="product-price-range" [data-slider-size="md" ] class=""></div> -->
                         <div id="product-price-range" class=""></div>
                         <div class="formCost d-flex gap-2 align-items-center mt-2">
                              <input class="form-control form-control-sm text-center w-50" type="text" id="maxCost"
                                   value="$200">
                         </div>
                    </b-col>
               </b-row>
          </b-card-body>
     </b-card>
</template>
<script setup lang="ts">
import { onMounted } from 'vue';
import { Icon } from "@iconify/vue";
import noUiSlider from 'nouislider';

onMounted(() => {
     const multiElementSlider = document.getElementById('product-price-range');
     if (multiElementSlider)
          noUiSlider.create(multiElementSlider, {
               start: [0, 500],
               connect: true,
               range: {
                    min: 0,
                    max: 1500
               }
          });
});
</script>