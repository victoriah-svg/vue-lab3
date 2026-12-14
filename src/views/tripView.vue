<template>
  <div class="page-content">
    <h2>Resor</h2>
    <!--loopar igenom arrayen så länge som det finns index (trips är namn på arrayen)-->
    <!--skickar varje objekt i arrayen som en trip till child-komponenten-->
    <TripItem v-for="trip in trips" :trip="trip" :key="trip._id" />
  </div>
</template>

<script setup>
import TripItem from "@/components/TripItem.vue";
//för att kunna använda reaktiv-data och onMounted
import { ref, onMounted } from "vue";

//state-variabel där resor som hämtas läggs in
const trips = ref([]);

//funktion som körs när komponenten renderats klart
onMounted(() => {
  /*onMounted tar en funktion som argument, här arrow-funktion
  och anropar funktionen getTrips*/
  getTrips();
});

//Hämta alla resor från api
const getTrips = async () => {
  try {
    const res = await fetch("https://lab2-2fullstack.onrender.com/trips");

    if (res.ok) {
      //omvandlar data till js-objekt
      const data = await res.json();

      trips.value = data; //behöver skriva value här i scripttaggen för här är det ett objekt
      //i template går det att komma åt med todo.todo i mustaschsyntaxen
    }
  } catch (error) {
    console.log("There was an error" + error);
  }
};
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
