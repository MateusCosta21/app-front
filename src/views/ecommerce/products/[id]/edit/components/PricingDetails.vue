<template>
  <b-card no-body>
    <b-card-header>
      <b-card-title>Pricing Details</b-card-title>
    </b-card-header>
    <b-card-body>
      <b-row>
        <b-col lg="4">
          <b-form>
            <b-form-group label="Price" label-for="product-price">
              <b-input-group class="mb-3">
                <template #prepend>
                  <b-input-group-text class="fs-20">
                    <i class='bx bx-dollar'></i>
                  </b-input-group-text>
                </template>
                <b-form-input type="number" placeholder="000" model-value="80" />
              </b-input-group>
            </b-form-group>
          </b-form>
        </b-col>
        <b-col lg="4">
          <b-form>
            <b-form-group label="Discount" label-for="product-discount">
              <b-input-group class="mb-3">
                <template #prepend>
                  <b-input-group-text class="fs-20">
                    <i class='bx bxs-discount'></i>
                  </b-input-group-text>
                </template>
                <b-form-input type="number" placeholder="000" model-value="30" />
              </b-input-group>
            </b-form-group>
          </b-form>
        </b-col>
        <b-col lg="4">
          <b-form>
            <b-form-group label="Tax" label-for="product-tex">
              <b-input-group class="mb-3">
                <template #prepend>
                  <b-input-group-text class="fs-20">
                    <i class='bx bxs-file-txt'></i>
                  </b-input-group-text>
                </template>
                <b-form-input type="number" placeholder="000" model-value="3" />
              </b-input-group>
            </b-form-group>
          </b-form>
        </b-col>
      </b-row>
    </b-card-body>
  </b-card>
</template>