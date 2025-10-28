<template>
     <b-col lg="3">
          <b-card no-body>
               <b-card-header>
                    <b-card-title>Popular Filters</b-card-title>
               </b-card-header>
               <b-card-body>
                    <div class="d-flex flex-wrap gap-2" role="group" aria-label="Basic checkbox toggle button group">
                         <input type="checkbox" class="btn-check" id="all-topic" checked>
                         <label class="btn bg-body rounded-pill d-flex justify-content-center align-items-center"
                              for="all-topic">All Topics (23)</label>

                         <template v-for="(item, idx) in filters" :key="idx">
                              <input type="checkbox" class="btn-check" :id="item.id">
                              <label class="btn bg-body rounded-pill d-flex justify-content-center align-items-center"
                                   :for="item.id">#{{ item.title }} ({{ item.references }})</label>
                         </template>
                    </div>
               </b-card-body>
               <b-card-footer class="border-top text-center">
                    <a href="#!" class="link-primary">View More</a>
               </b-card-footer>
          </b-card>
     </b-col>
</template>
<script setup lang="ts">
const filters = [
     // { id: 'all-topic', title: 'All Topics', references: 23 },
     { id: 'saas', title: 'SaaS', references: 21 },
     { id: 'latam', title: 'LatAm', references: 5 },
     { id: 'inbound', title: 'inbound', references: 4 },
     { id: 'europe', title: 'Europe', references: 25 },
     { id: 'performance', title: 'Performance-marketing', references: 7 },
     { id: 'facebook', title: 'Facebook-advertising', references: 8 },
];
</script>