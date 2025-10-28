<template>
  <b-card no-body>
    <b-card-header>
      <b-card-title>Product Information</b-card-title>
    </b-card-header>
    <b-card-body>
      <b-row>
        <b-col lg="6">
          <b-form>
            <div class="mb-3">
              <b-form-group label="Product Name" label-for="product-name">
                <b-form-input id="product-name" placeholder="Items Name" model-value="Men Black Slim Fit T-shirt" />
              </b-form-group>
            </div>
          </b-form>
        </b-col>
        <b-col lg="6">
          <b-form>
            <b-form-group label="Product Categories" label-for="product-categories">
              <ChoicesSelect id="product-categories" class="form-control" :choice-options="{ dataChoicesGroups: true }">
                <option value="">Choose a categories</option>
                <option value="Fashion" selected>Fashion</option>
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
      </b-row>
      <b-row>
        <b-col lg="4">
          <b-form>
            <div class="mb-3">
              <b-form-group label="Brand" label-for="product-brand">
                <b-form-input id="product-brand" placeholder="Brand Name" model-value="Larkon Fashion" />
              </b-form-group>
            </div>
          </b-form>
        </b-col>
        <b-col lg="4">
          <b-form>
            <div class="mb-3">
              <b-form-group label="Weight" label-for="product-weight">
                <b-form-input id="product-weight" placeholder="In gm & kg" model-value="300gm" />
              </b-form-group>
            </div>
          </b-form>
        </b-col>
        <b-col lg="4">
          <b-form>
            <b-form-group label="Gender" label-for="gender">
              <ChoicesSelect id="gender" class="form-control" :choice-options="{ dataChoicesGroups: true }">
                <option value="">Select Gender</option>
                <option value="Men" selected>Men</option>
                <option value="Women">Women</option>
                <option value="Other">Other</option>
              </ChoicesSelect>
            </b-form-group>
          </b-form>
        </b-col>
      </b-row>
      <b-row class="mb-4">
        <b-col lg="4">
          <div class="mt-3">
            <h5 class="text-dark fw-medium">Size :</h5>
            <div class="d-flex flex-wrap gap-2" role="group" aria-label="Basic checkbox toggle button group">
              <input type="checkbox" class="btn-check" id="size-xs1">
              <label class="btn btn-light avatar-sm rounded d-flex justify-content-center align-items-center"
                for="size-xs1">XS</label>

              <input type="checkbox" class="btn-check" id="size-s1" checked>
              <label class="btn btn-light avatar-sm rounded d-flex justify-content-center align-items-center"
                for="size-s1">S</label>

              <input type="checkbox" class="btn-check" id="size-m1" checked>
              <label class="btn btn-light avatar-sm rounded d-flex justify-content-center align-items-center"
                for="size-m1">M</label>

              <input type="checkbox" class="btn-check" id="size-xl1" checked>
              <label class="btn btn-light avatar-sm rounded d-flex justify-content-center align-items-center"
                for="size-xl1">Xl</label>

              <input type="checkbox" class="btn-check" id="size-xxl1" checked>
              <label class="btn btn-light avatar-sm rounded d-flex justify-content-center align-items-center"
                for="size-xxl1">XXL</label>
              <input type="checkbox" class="btn-check" id="size-3xl1">
              <label class="btn btn-light avatar-sm rounded d-flex justify-content-center align-items-center"
                for="size-3xl1">3XL</label>

            </div>
          </div>
        </b-col>
        <b-col lg="5">
          <div class="mt-3">
            <h5 class="text-dark fw-medium">Colors :</h5>
            <div class="d-flex flex-wrap gap-2" role="group" aria-label="Basic checkbox toggle button group">
              <input type="checkbox" class="btn-check" id="color-dark1" checked>
              <label class="btn btn-light avatar-sm rounded d-flex justify-content-center align-items-center"
                for="color-dark1"> <i class="bx bxs-circle fs-18 text-dark"></i></label>

              <input type="checkbox" class="btn-check" id="color-yellow1" checked>
              <label class="btn btn-light avatar-sm rounded d-flex justify-content-center align-items-center"
                for="color-yellow1"> <i class="bx bxs-circle fs-18 text-warning"></i></label>

              <input type="checkbox" class="btn-check" id="color-white1" checked>
              <label class="btn btn-light avatar-sm rounded d-flex justify-content-center align-items-center"
                for="color-white1"> <i class="bx bxs-circle fs-18 text-white"></i></label>

              <input type="checkbox" class="btn-check" id="color-red1" checked>
              <label class="btn btn-light avatar-sm rounded d-flex justify-content-center align-items-center"
                for="color-red1"> <i class="bx bxs-circle fs-18 text-primary"></i></label>

              <input type="checkbox" class="btn-check" id="color-green1">
              <label class="btn btn-light avatar-sm rounded d-flex justify-content-center align-items-center"
                for="color-green1"> <i class="bx bxs-circle fs-18 text-success"></i></label>

              <input type="checkbox" class="btn-check" id="color-blue1">
              <label class="btn btn-light avatar-sm rounded d-flex justify-content-center align-items-center"
                for="color-blue1"> <i class="bx bxs-circle fs-18 text-danger"></i></label>

              <input type="checkbox" class="btn-check" id="color-sky1">
              <label class="btn btn-light avatar-sm rounded d-flex justify-content-center align-items-center"
                for="color-sky1"> <i class="bx bxs-circle fs-18 text-info"></i></label>

              <input type="checkbox" class="btn-check" id="color-gray1">
              <label class="btn btn-light avatar-sm rounded d-flex justify-content-center align-items-center"
                for="color-gray1"> <i class="bx bxs-circle fs-18 text-secondary"></i></label>

            </div>
          </div>
        </b-col>
      </b-row>
      <b-row>
        <b-col lg="12">
          <div class="mb-3">
            <b-form-group label="Description" label-for="description">
              <b-form-textarea id="description" class="bg-light-subtle"
                placeholder="Short description about the product" rows="7"
                model-value="Top in sweatshirt fabric made from a cotton blend with a soft brushed inside. Relaxed fit with dropped shoulders, long sleeves and ribbing around the neckline, cuffs and hem. Small metal text applique." />
            </b-form-group>
          </div>
        </b-col>
      </b-row>
      <b-row>
        <b-col lg="4">
          <b-form>
            <div class="mb-3">
              <b-form-group label="Tag Number" label-for="product-id">
                <b-form-input type="number" id="product-id" placeholder="#******" model-value="36294007" />
              </b-form-group>
            </div>

          </b-form>
        </b-col>
        <b-col lg="4">
          <b-form>
            <div class="mb-3">
              <b-form-group label="Stock" label-for="product-stock">
                <b-form-input type="number" id="product-stock" placeholder="Quantity" model-value="465" />
              </b-form-group>
            </div>

          </b-form>
        </b-col>
        <b-col lg="4">
          <b-form-group label="Tag" label-for="product-tag">
            <ChoicesSelect id="product-tag" class="form-control" :choice-options="{ removeItemButton: true }" v-model="multipleSelected" multiple>
              <option value="Fashion" selected>Fashion</option>
              <option value="Electronics">Electronics</option>
              <option value="Watches">Watches</option>
              <option value="Headphones">Headphones</option>
            </ChoicesSelect>
          </b-form-group>
        </b-col>
      </b-row>
    </b-card-body>
  </b-card>
</template>
<script setup lang="ts">
import {ref} from "vue"
const multipleSelected = ref('Fashion');
</script>