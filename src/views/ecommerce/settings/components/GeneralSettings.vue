<template>
  <b-row>
    <b-col lg="12">
      <b-card no-body>
        <b-card-header>
          <b-card-title class="d-flex align-items-center gap-1">
            <Icon icon="solar:settings-bold-duotone" class="text-primary fs-20" />General Settings
          </b-card-title>
        </b-card-header>
        <b-card-body>
          <b-row>
            <b-col lg="6">
              <b-form>
                <div class="mb-3">
                  <b-form-group label="Meta Title">
                    <b-form-input id="meta-name" placeholder="Title" />
                  </b-form-group>
                </div>
              </b-form>
            </b-col>
            <b-col lg="6">
              <b-form>
                <div class="mb-3">
                  <b-form-group label="Meta Tag Keyword">
                    <b-form-input id="meta-tag" placeholder="Enter word" />
                  </b-form-group>
                </div>
              </b-form>
            </b-col>
            <b-col lg="6">
              <b-form>
                <div class="mb-3">
                  <b-form-group label="Store Themes" label-for="themes">
                    <ChoicesSelect id="themes" class="form-control" :choice-options="{ dataChoicesGroups: true }">
                      <option value="">Default</option>
                      <option value="Dark">Dark</option>
                      <option value="Minimalist">Minimalist</option>
                      <option value="High Contrast">High Contrast</option>
                    </ChoicesSelect>
                  </b-form-group>
                </div>
              </b-form>
            </b-col>
            <b-col lg="6">
              <b-form>
                <div class="mb-3">
                  <b-form-group label="Layout" label-for="layout">
                    <ChoicesSelect id="layout" class="form-control" :choice-options="{ dataChoicesGroups: true }">
                      <option value="">Default</option>
                      <option value="Electronics">Electronics</option>
                      <option value="Fashion">Fashion</option>
                      <option value="Dining">Dining</option>
                      <option value="Interior">Interior</option>
                      <option value="Home">Home</option>
                    </ChoicesSelect>
                  </b-form-group>
                </div>
              </b-form>
            </b-col>
            <b-col lg="12">
              <div class="">
                <b-form-group label="Description" label-for="description">
                  <b-form-textarea id="description" class="bg-light-subtle" placeholder="Type description" rows="4" />
                </b-form-group>
              </div>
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