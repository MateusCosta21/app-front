<template>
  <b-row>
    <b-col lg="12">
      <b-card no-body>
        <b-card-header>
          <b-card-title class="d-flex align-items-center gap-1">
            <Icon icon="solar:shop-2-bold-duotone" class="text-primary fs-20" />Store Settings
          </b-card-title>
        </b-card-header>
        <b-card-body>
          <b-row>
            <b-col lg="6">
              <b-form>
                <div class="mb-3">
                  <b-form-group label="Store Name" label-for="store-name">
                    <b-form-input type="text" id="store-name" placeholder="Enter name" />
                  </b-form-group>
                </div>
              </b-form>
            </b-col>
            <b-col lg="6">
              <b-form>
                <div class="mb-3">
                  <b-form-group label="Store Owner Full Name" label-for="owner-name">
                    <b-form-input type="text" id="owner-name" placeholder="Full name" />
                  </b-form-group>
                </div>
              </b-form>
            </b-col>
            <b-col lg="6">
              <div class="mb-3">
                <b-form-group label="Owner Phone number" label-for="schedule-number">
                  <b-form-input type="number" id="schedule-number" placeholder="Number" />
                </b-form-group>
              </div>
            </b-col>
            <b-col lg="6">
              <b-form>
                <div class="mb-3">
                  <b-form-group label="Owner Email" label-for="schedule-email">
                    <b-form-input type="email" id="schedule-email" placeholder="Email" />
                  </b-form-group>
                </div>
              </b-form>
            </b-col>
            <b-col lg="12">
              <div class="mb-3">
                <b-form-group label="Full Address" label-for="address">
                  <b-form-textarea id="address" class="bg-light-subtle" placeholder="Type address" rows="3" />
                </b-form-group>
              </div>
            </b-col>
            <b-col lg="4">
              <b-form>
                <div class="mb-3">
                  <b-form-group label="Zip-Code" label-for="your-zipcode">
                    <b-form-input type="number" id="your-zipcode" placeholder="zip-code" />
                  </b-form-group>
                </div>
              </b-form>
            </b-col>
            <b-col lg="4">
              <b-form>
                <div class="mb-3">
                  <b-form-group label="City" label-for="choices-city">
                    <ChoicesSelect id="choices-city" class="form-control" :choice-options="{ dataChoicesGroups: true }">
                      <option value="">Choose a city</option>
                      <optgroup label="UK">
                        <option value="London">London</option>
                        <option value="Manchester">Manchester</option>
                        <option value="Liverpool">Liverpool</option>
                      </optgroup>
                      <optgroup label="FR">
                        <option value="Paris">Paris</option>
                        <option value="Lyon">Lyon</option>
                        <option value="Marseille">Marseille</option>
                      </optgroup>
                      <optgroup label="DE" disabled>
                        <option value="Hamburg">Hamburg</option>
                        <option value="Munich">Munich</option>
                        <option value="Berlin">Berlin</option>
                      </optgroup>
                      <optgroup label="US">
                        <option value="New York">New York</option>
                        <option value="Washington" disabled>
                          Washington
                        </option>
                        <option value="Michigan">Michigan</option>
                      </optgroup>
                      <optgroup label="SP">
                        <option value="Madrid">Madrid</option>
                        <option value="Barcelona">Barcelona</option>
                        <option value="Malaga">Malaga</option>
                      </optgroup>
                      <optgroup label="CA">
                        <option value="Montreal">Montreal</option>
                        <option value="Toronto">Toronto</option>
                        <option value="Vancouver">Vancouver</option>
                      </optgroup>
                    </ChoicesSelect>
                  </b-form-group>
                </div>
              </b-form>
            </b-col>
            <b-col lg="4">
              <b-form>
                <b-form-group label="Country" label-for="choices-country">
                  <ChoicesSelect id="choices-country" class="form-control"
                    :choice-options="{ dataChoicesGroups: true }">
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
          </b-row>
        </b-card-body>
      </b-card>
    </b-col>
  </b-row>
</template>
<script setup lang="ts">
import { Icon } from '@iconify/vue';
</script>