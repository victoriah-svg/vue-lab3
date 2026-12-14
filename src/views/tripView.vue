<template>
  <div class="page-content">
    <h2>Resor</h2>
    <TripItem />
  </div>
</template>

<script setup>
import TripItem from "@/components/TripItem.vue";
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
