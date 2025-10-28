<template>
  <b-row>
    <b-col lg="3">
      <b-card-title>Personal Details</b-card-title>
    </b-col>
    <b-col lg="9">
      <b-row>
        <b-col lg="6">
          <b-form>
            <div class="mb-3">
              <b-form-group label="First Name" label-for="first-name">
                <b-form-input id="first-name" placeholder="First name" />
              </b-form-group>
            </div>
          </b-form>
        </b-col>
        <b-col lg="6">
          <b-form>
            <div class="mb-3">
              <b-form-group label="Last Name" label-for="last-name">
                <b-form-input id="last-name" placeholder="Last name" />
              </b-form-group>
            </div>
          </b-form>
        </b-col>
        <b-col lg="6">
          <b-form>
            <div class="mb-3">
              <b-form-group label="Your Email" label-for="your-email">
                <b-form-input type="email" id="your-email" placeholder="Email" />
              </b-form-group>
            </div>
          </b-form>
        </b-col>
        <b-col lg="6">
          <b-form>
            <div class="mb-3">
              <b-form-group label="Phone number" label-for="your-number">
                <b-form-input type="number" id="your-number" placeholder="Number" />
              </b-form-group>
            </div>
          </b-form>
        </b-col>
      </b-row>
    </b-col>
  </b-row>
</template>