<template>
  <footer>
    <p><RouterLink to="/">Rese-lista</RouterLink> | Victoria Helin</p>
    <p>Fullstacksutveckling - Mittuniversitetet</p>
  </footer>
</template>

<script setup>
//Importerar RouterLink för att kunna använda denna för länkar i menyn
import { RouterLink } from "vue-router";
</script>

<style scoped>
footer {
  background-color: #98472d;
  color: #fffaf3;
  font-family: Arial, sans-serif;
  padding: 20px;
  text-align: center;
  margin-top: 30px;
}

footer p {
  max-width: none;
  margin: 0 auto;
}

a {
  text-decoration: none;
  color: #fffaf3;
  font-size: 1em;
}
</style>
