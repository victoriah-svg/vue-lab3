<template>
  <!--Herobild-->
  <section></section>
</template>

<script setup></script>

<style scoped>
section {
  display: flex;
  position: relative;
  min-height: 680px;
  height: 85vh;
  max-height: 900px;

  background-image:
    linear-gradient(90deg, rgba(20, 45, 43, 0.55), rgba(20, 45, 43, 0.05)),
    url("@/assets/images/hero-image.jpg");

  background-size: cover;
  background-position: center 55%;
  background-repeat: no-repeat;

  align-items: center;
  overflow: hidden;
  color: #fff;
  font-family: Arial, sans-serif;
}
</style>
