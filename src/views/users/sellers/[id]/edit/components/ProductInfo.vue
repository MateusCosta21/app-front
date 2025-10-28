<template>
     <b-card no-body>
          <b-card-header>
               <b-card-title>Seller Product Information</b-card-title>
          </b-card-header>
          <b-card-body>
               <b-row>
                    <b-col lg="4">
                         <b-form>
                              <b-form-group label="Items Stock" label-for="items-stock" class="mb-3">
                                   <b-form-input type="number" id="items-stock" placeholder="000" model-value="865" />
                              </b-form-group>
                         </b-form>
                    </b-col>
                    <b-col lg="4">
                         <b-form>
                              <b-form-group label="Product Sells" label-for="items-sells" class="mb-3">
                                   <b-form-input type="number" id="items-sells" placeholder="000" model-value="4897" />
                              </b-form-group>
                         </b-form>
                    </b-col>
                    <b-col lg="4">
                         <b-form>
                              <b-form-group label="Happy Client" label-for="happy-client" class="mb-3">
                                   <b-form-input type="number" id="happy-client" placeholder="000" model-value="2826" />
                              </b-form-group>
                         </b-form>
                    </b-col>
               </b-row>
          </b-card-body>
     </b-card>
</template>