<template>
  <b-card no-body>
    <b-card-header>
      <b-card-title>General Information</b-card-title>
    </b-card-header>
    <b-card-body>
      <b-row>
        <b-col lg="6">
          <b-form>
            <b-form-group label="Category Title" label-for="category-title" class="mb-3">
              <b-form-input type="text" id="category-title" placeholder="Enter Title" />
            </b-form-group>
          </b-form>
        </b-col>
        <b-col lg="6">
          <b-form>
            <b-form-group label="Create By" label-for="option">
              <ChoicesSelect id="option" class="form-control">
                <option value="">Select Crater</option>
                <option value="Seller">Seller</option>
                <option value="Admin">Admin</option>
                <option value="Other">Other</option>
              </ChoicesSelect>
            </b-form-group>
          </b-form>
        </b-col>
        <b-col lg="6">
          <b-form>
            <b-form-group label="Stock" label-for="product-stock" class="mb-3">
              <b-form-input type="number" id="product-stock" placeholder="Quantity" />
            </b-form-group>
          </b-form>
        </b-col>
        <b-col lg="6">
          <b-form>
            <b-form-group label="Tag ID" label-for="product-id" class="mb-3">
              <b-form-input type="number" id="product-id" placeholder="#******" />
            </b-form-group>
          </b-form>
        </b-col>
        <b-col lg="12">
          <div class="mb-0">
            <b-form-group label="Description" label-for="description">
              <b-form-textarea id="description" class="bg-light-subtle" placeholder="Type description" rows="7" />
            </b-form-group>
          </div>
        </b-col>
      </b-row>
    </b-card-body>
  </b-card>
</template>