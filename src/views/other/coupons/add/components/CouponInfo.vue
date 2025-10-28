<template>
  <b-col lg="7">
    <b-card no-body>
      <b-card-header>
        <b-card-title>Coupon Information</b-card-title>
      </b-card-header>
      <b-card-body>
        <b-row>
          <b-col lg="6">
            <div class="mb-3">
              <b-form-group label="Coupons Code" label-for="coupons-code">
                <b-form-input id="coupons-code" placeholder="Code Enter" />
              </b-form-group>
            </div>
          </b-col>
          <b-col lg="6">
            <b-form>
              <b-form-group label="Discount Products" label-for="product-categories">
                <ChoicesSelect id="product-categories" class="form-control"
                  :choice-options="{ dataChoicesGroups: true }">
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
              <b-form-group label="Discount Country" label-for="choices-country">
                <ChoicesSelect id="choices-country" class="form-control" :choice-options="{ dataChoicesGroups: true }">
                  <option value="">Choose a country</option>
                  <optgroup label="">
                    <option value="">United Kingdom</option>
                    <option value="Fran">France</option>
                    <option value="Netherlands">Netherlands</option>
                    <option value="U.S.A">U.S.A</option>
                    <option value="Denmark">Denmark</option>
                    <option value="Canada">Canada</option>
                    <option value="Australia">Australia</option>
                    <option value="India">India</option>
                    <option value="Germany">Germany</option>
                    <option value="Spain">Spain</option>
                    <option value="United Arab Emirates">United Arab Emirates</option>
                  </optgroup>
                </ChoicesSelect>
              </b-form-group>
            </b-form>
          </b-col>
          <b-col lg="6">
            <div class="mb-3">
              <b-form-group label="Coupons Limits" label-for="coupons-limits">
                <b-form-input type="number" id="coupons-limits" placeholder="limits number" />
              </b-form-group>
            </div>
          </b-col>
        </b-row>
        <b-card-title class="mb-3 mt-2">Coupons Types</b-card-title>
        <b-row class="mb-3">
          <b-col lg="4">
            <div class="d-flex gap-2 align-items-center">
              <b-form-radio name="flexRadioDefault6" checked> Free Shipping </b-form-radio>
            </div>
          </b-col>
          <b-col lg="4">
            <b-form-radio name="flexRadioDefault6"> Percentage </b-form-radio>
          </b-col>
          <b-col lg="4">
            <b-form-radio name="flexRadioDefault6"> Fixed Amount </b-form-radio>
          </b-col>
        </b-row>
        <b-row>
          <b-col lg="12">
            <b-form-group label="Discount Value" label-for="discount-value">
              <b-form-input id="discount-value" placeholder="value enter" />
            </b-form-group>
          </b-col>
        </b-row>
      </b-card-body>
      <b-card-footer class="border-top">
        <a href="#!" class="btn btn-primary">Create Coupon</a>
      </b-card-footer>
    </b-card>
  </b-col>
</template>