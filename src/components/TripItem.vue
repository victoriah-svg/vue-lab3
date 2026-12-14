<template>
  <article>
    <!--Skriver ut datan från objektet trip som skickats via props-->
    <p>{{ trip.country }}</p>
    <p><span class="bold">Stad: </span>{{ trip.city }}</p>
    <!--Använder ternary operator för att skriva ja om visited är tru och nej om den är false-->
    <p><span class="bold">Besökt: </span>{{ trip.visited ? "Ja" : "Nej" }}</p>
    <p><span class="bold">Landskod: </span>{{ trip.countrycode }}</p>
    <!--Lägger till eventlyssnare som anropar emiten deleteTrip, skickar med id, tar 
  emot id i funktion deleteTrip i parentkomponent-->
    <i
      class="fa-solid fa-trash-can fa-xl"
      @click="$emit('deleteTrip', trip._id)"
    ></i>
  </article>
</template>

<script setup>
//definierar props
const props = defineProps({
  //tar emot varje objekt för sig
  trip: Object,
});

//definierar emit som triggas när knapp klickats på
const emits = defineEmits(["deleteTrip"]);
</script>

<style scoped>
article {
  background-color: #fffaf3;
  padding: 25px;
  border-radius: 12px;
  border: 1px solid #e7d5c4;
  box-shadow: 0 4px 10px rgba(38, 63, 59, 0.08);
  max-width: 300px;
  position: relative;
  transition: 0.3s ease;
  margin: 20px auto;
  z-index: 1;
}

/* Hover-effekt */
article:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 18px rgba(38, 63, 59, 0.15);
}

/* Text i kortet */
article p {
  color: #263f3b;
  font-size: 15px;
  margin: 10px 0;
}

/* Landets namn */
article p:first-child {
  color: #98472d;
  font-size: 22px;
  font-weight: bold;
  margin-bottom: 15px;
}

/* Soptunneikonen */
article i {
  position: absolute;
  bottom: 20px;
  right: 22px;
  color: #98472d;
  cursor: pointer;
  transition: 0.2s ease;
}

article i:hover {
  color: #c45d43;
  transform: scale(1.1);
}

.bold {
  font-weight: bold;
}
</style>
