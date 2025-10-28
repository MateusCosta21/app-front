<template>
  <b-row>
    <b-col lg="12">
      <b-card no-body>
        <b-card-header>
          <b-card-title class="d-flex align-items-center gap-1">
            <Icon icon="solar:compass-bold-duotone" class="text-primary fs-20" />Localization Settings
          </b-card-title>
        </b-card-header>
        <b-card-body>
          <b-row>
            <b-col lg="6">
              <b-form>
                <div class="mb-3">
                  <b-form-group label="Country" label-for="choices-country1">
                    <ChoicesSelect id="choices-country1" class="form-control"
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
                </div>
              </b-form>
            </b-col>
            <b-col lg="6">
              <b-form>
                <div class="mb-3">
                  <b-form-group label="Language" label-for="choices-language">
                    <ChoicesSelect id="choices-language" class="form-control"
                      :choice-options="{ dataChoicesGroups: true }">
                      <option value="">English</option>
                      <optgroup label="">
                        <option value="">Russian</option>
                        <option value="Arabic">Arabic</option>
                        <option value="Spanish">Spanish</option>
                        <option value="Turkish">Turkish</option>
                        <option value="German">German</option>
                        <option value="Armenian">Armenian</option>
                        <option value="Italian">Italian</option>
                        <option value="Catalán">Catalán</option>
                        <option value="Hindi">Hindi</option>
                        <option value="Japanese">Japanese</option>
                        <option value="French">French</option>
                      </optgroup>
                    </ChoicesSelect>
                  </b-form-group>
                </div>
              </b-form>
            </b-col>
            <b-col lg="6">
              <b-form>
                <div class="mb-3">
                  <b-form-group label="Currency" label-for="choices-currency">
                    <ChoicesSelect id="choices-currency" class="form-control"
                      :choice-options="{ dataChoicesGroups: true }">
                      <option value="">Us Dollar</option>
                      <optgroup label="">
                        <option value="">Pound</option>
                        <option value="Indian Rupee">Indian Rupee</option>
                        <option value="Euro">Euro</option>
                        <option value="Australian Dollar">Australian Dollar</option>
                        <option value="Japanese Yen">Japanese Yen</option>
                        <option value="Korean Won">Korean Won</option>
                      </optgroup>
                    </ChoicesSelect>
                  </b-form-group>
                </div>
              </b-form>
            </b-col>
            <b-col lg="6">
              <b-form>
                <div class="mb-3">
                  <b-form-group label="Length Class" label-for="choices-length">
                    <ChoicesSelect id="choices-length" class="form-control"
                      :choice-options="{ dataChoicesGroups: true }">
                      <option value="">Centimeter</option>
                      <optgroup label="">
                        <option value="">Millimeter</option>
                        <option value="Inch">Inch</option>
                      </optgroup>
                    </ChoicesSelect>
                  </b-form-group>
                </div>
              </b-form>
            </b-col>
            <b-col lg="6">
              <b-form>
                <div class="">
                  <b-form-group label="Weight Class" label-for="choices-weight">
                    <ChoicesSelect id="choices-weight" class="form-control"
                      :choice-options="{ dataChoicesGroups: true }">
                      <option value="">Kilogram</option>
                      <optgroup label="">
                        <option value="">Gram</option>
                        <option value="Pound">Pound</option>
                        <option value="Ounce">Ounce</option>
                      </optgroup>
                    </ChoicesSelect>
                  </b-form-group>
                </div>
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