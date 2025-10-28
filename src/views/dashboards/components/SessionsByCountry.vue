<template>
  <b-col lg="4">
    <b-card no-body>
      <b-card-body>
        <b-card-title tag="h5">Sessions by Country</b-card-title>
        <JsVectorMap id="world-map-markers" :height="316" :options="worldMapOptions" />
        <b-row class="text-center">
          <b-col cols="6">
            <p class="text-muted mb-2">This Week</p>
            <h3 class="text-dark mb-3">23.5k</h3>
          </b-col>
          <b-col cols="6">
            <p class="text-muted mb-2">Last Week</p>
            <h3 class="text-dark mb-3">41.05k</h3>
          </b-col>
        </b-row>
      </b-card-body>
    </b-card>
  </b-col>
</template>
<script setup lang="ts">
const worldMapOptions = {
  map: 'world',
  selector: '#world-map-markers',
  zoomOnScroll: true,
  zoomButtons: false,
  markersSelectable: true,
  markers: [
    { name: 'Canada', coords: [56.1304, -106.3468] },
    { name: 'Brazil', coords: [-14.235, -51.9253] },
    { name: 'Russia', coords: [61, 105] },
    { name: 'China', coords: [35.8617, 104.1954] },
    { name: 'United States', coords: [37.0902, -95.7129] }
  ],
  markerStyle: {
    initial: { fill: '#7f56da' },
    selected: { fill: '#22c55e' }
  },
  labels: {
    markers: {
      render: (marker: any) => marker.name
    }
  },
  regionStyle: {
    initial: {
      fill: 'rgba(169,183,197, 0.3)',
      fillOpacity: 1
    }
  }
};
</script>