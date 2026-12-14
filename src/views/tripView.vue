<template>
  <div class="page-content">
    <h2>Resor</h2>
    <!--loopar igenom arrayen så länge som det finns index (trips är namn på arrayen)-->
    <!--skickar varje objekt i arrayen som en trip till child-komponenten och tar emot eventet deleteTrip från 
    childkomponenten och anropar delete-funktion-->
    <TripItem
      v-for="trip in trips"
      :trip="trip"
      :key="trip._id"
      @delete-trip="deleteTrip"
    />

    <div>
      <h3>Lägg till resor</h3>
      <!-- Lägger till formulär, lyssnar på emit-eventet refresh-trips och hämtar resorna på nytt -->
      <AddTrip @refresh-trips="getTrips" />
    </div>
  </div>

  <!--Tar emot emiten, eventet från child komponenten -->
</template>

<script setup>
//TripItem komponent
import TripItem from "@/components/TripItem.vue";
//AddTrip-komponent
import AddTrip from "@/components/AddTrip.vue";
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
    //hämtar alla resor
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

//funktion som anropas från child-komponenten vid klick på knapp
//tar emot id från childkomponent
const deleteTrip = async (id) => {
  try {
    //ta bort resa med specifikt id
    const res = await fetch(
      "https://lab2-2fullstack.onrender.com/trips/" + id,
      {
        method: "DELETE",
      },
    );

    if (res.ok) {
      //hämtar in listan på nytt
      getTrips();
    }
  } catch (error) {
    console.log("There was an error" + error);
  }
};
</script>

<style scoped>
h2,
h3 {
  text-align: center;
  font-size: 2em;
}

.page-content {
  max-width: 1200px;
  margin: 0 auto;
}
</style>
