<template>
  <div class="page-content">
    <h2>Resor</h2>
    <!--loopar igenom arrayen så länge som det finns index (trips är namn på arrayen)-->
    <!--skickar varje objekt i arrayen som en trip till child-komponenten-->
    <TripItem v-for="trip in trips" :trip="trip" />
  </div>
</template>

<script setup>
import TripItem from "@/components/TripItem.vue";
//för att kunna använda reaktiv-data
import { ref } from "vue";

//state-variabel (array med objekt)
const trips = ref([
  {
    country: "Cuba",
    city: "Havanna",
    visited: true,
    countrycode: 123,
  },
]);
</script>

<style scoped>
h2 {
  text-align: center;
  font-size: 2em;
}

.page-content {
  max-width: 1200px;
  margin: 0 auto;
}
</style>
