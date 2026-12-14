<template>
  <article>
    <!--Skriver ut datan från objektet trip som skickats via props-->
    <p>{{ trip.country }}</p>
    <p>{{ trip.city }}</p>
    <p>{{ trip.visited }}</p>
    <p>{{ trip.countrycode }}</p>
  </article>
</template>

<script setup>
//definierar props
const props = defineProps({
  //tar emot varje objekt för sig
  trip: Object,
});
</script>

<style scoped></style>
