<script setup>
//Importerar in RouterView för routes och RouterLink för aktiva länkar
import { RouterLink, RouterView } from "vue-router";
//Header-komponent
import Header from "./components/Header.vue";
//Footer-komponent
import Footer from "./components/Footer.vue";
</script>

<template>
  <!--Komponent för header-->
  <Header />
  <main>
    <!--Lägger till komponenten Routerview för att kunna visa de olika routes-->
    <RouterView />
  </main>
  <!--Komponent för footer-->
  <Footer />
</template>

<style scoped></style>
