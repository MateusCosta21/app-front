<template>
  <b-card no-body>
    <b-card-body>
      <div class="d-flex flex-wrap align-items-center justify-content-between gap-2">
        <div>
          <h4 class="fw-medium text-dark d-flex align-items-center gap-2">#0758267/90 <span
              class="badge bg-success-subtle text-success  px-2 py-1 fs-13">Paid</span><span
              class="border border-warning text-warning fs-13 px-2 py-1 rounded">In Progress</span></h4>
          <p class="mb-0">Order / Order Details / #0758267/90 - April 23 , 2024 at 6:23 pm</p>
        </div>
        <div>
          <a href="#!" class="btn btn-outline-secondary">Refund</a>{{ ' ' }}
          <a href="#!" class="btn btn-outline-secondary">Return</a>{{ ' ' }}
          <a href="#!" class="btn btn-primary">Edit Order</a>
        </div>
      </div>

      <div class="mt-4">
        <h4 class="fw-medium text-dark">Progress</h4>
      </div>
      <b-row class="row-cols-xxl-5 row-cols-md-2 row-cols-1">
        <b-col>
          <b-progress class="mt-3" style="height: 10px;">
            <b-progress-bar variant="success" :value="100" striped animated />
          </b-progress>
          <p class="mb-0 mt-2">Order Confirming</p>
        </b-col>
        <b-col>
          <b-progress class="mt-3" style="height: 10px;">
            <b-progress-bar variant="success" :value="100" striped animated />
          </b-progress>
          <p class="mb-0 mt-2">Payment Pending</p>
        </b-col>
        <b-col>
          <b-progress class="mt-3" style="height: 10px;">
            <b-progress-bar variant="warning" :value="60" striped animated />
          </b-progress>
          <div class="d-flex align-items-center gap-2 mt-2">
            <p class="mb-0">Processing</p>
            <b-spinner variant="warning" small />
          </div>
        </b-col>
        <b-col>
          <b-progress class="mt-3" style="height: 10px;">
            <b-progress-bar variant="primary" :value="0" striped animated />
          </b-progress>
          <p class="mb-0 mt-2">Shipping</p>
        </b-col>
        <b-col>
          <b-progress class="mt-3" style="height: 10px;">
            <b-progress-bar variant="primary" :value="0" striped animated />
          </b-progress>
          <p class="mb-0 mt-2">Delivered</p>
        </b-col>
      </b-row>
    </b-card-body>
    <b-card-footer class="d-flex flex-wrap align-items-center justify-content-between bg-light-subtle gap-2">
      <p class="border rounded mb-0 px-2 py-1 bg-body"><i class='bx bx-arrow-from-left align-middle fs-16'></i>
        Estimated shipping date : <span class="text-dark fw-medium">Apr 25 , 2024</span></p>
      <div>
        <a href="#!" class="btn btn-primary">Make As Ready To Ship</a>
      </div>
    </b-card-footer>
  </b-card>
</template>