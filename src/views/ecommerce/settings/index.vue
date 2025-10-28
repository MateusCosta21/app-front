<template>
  <VerticalLayout title="Settings">
    <div class="container-xxl">
      <GeneralSettings />
      <StoreSettings />
      <LocalizationSettings />
      <b-row>
        <CategoriesSettings />
        <ReviewsSettings />
        <VouchersSettings />
        <TaxSettings />
      </b-row>
      <CustomersSettings />
      <div class="text-end">
        <a href="#!" class="btn btn-danger">Cancel</a>{{ ' ' }}
        <a href="#!" class="btn btn-success">Save Change</a>
      </div>
    </div>
  </VerticalLayout>
</template>
<script setup lang="ts">
import VerticalLayout from "@/layouts/VerticalLayout.vue";

import GeneralSettings from "@/views/ecommerce/settings/components/GeneralSettings.vue";
import StoreSettings from "@/views/ecommerce/settings/components/StoreSettings.vue";
import LocalizationSettings from "@/views/ecommerce/settings/components/LocalizationSettings.vue";
import CategoriesSettings from "@/views/ecommerce/settings/components/CategoriesSettings.vue";
import ReviewsSettings from "@/views/ecommerce/settings/components/ReviewsSettings.vue";
import VouchersSettings from "@/views/ecommerce/settings/components/VouchersSettings.vue";
import TaxSettings from "@/views/ecommerce/settings/components/TaxSettings.vue";
import CustomersSettings from "@/views/ecommerce/settings/components/CustomersSettings.vue";
</script>