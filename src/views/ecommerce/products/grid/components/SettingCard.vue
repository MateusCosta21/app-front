<template>
  <b-card no-body class="bg-light-subtle">
    <b-card-header class="border-0">
      <b-row class="justify-content-between align-items-center">
        <b-col lg="6">
          <ol class="breadcrumb mb-0">
            <li class="breadcrumb-item fw-medium"><a href="javascript: void(0);" class="text-dark">Categories</a>
            </li>
            <li class="breadcrumb-item active">All Product</li>
          </ol>
          <p class="mb-0 text-muted">Showing all <span class="text-dark fw-semibold">5,786</span> items results
          </p>
        </b-col>
        <b-col lg="6">
          <div class="text-md-end mt-3 mt-md-0">
            <button type="button" class="btn btn-outline-secondary me-1"><i class="bx bx-cog me-1"></i>More
              Setting</button>
            <button type="button" class="btn btn-outline-secondary me-1"><i class="bx bx-filter-alt me-1"></i>
              Filters</button>
            <router-link :to="{name: 'product.create'}" class="btn btn-success me-1"><i class="bx bx-plus"></i> New Product</router-link>
          </div>
        </b-col>
      </b-row>
    </b-card-header>
  </b-card>
</template>