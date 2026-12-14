<template>
  <header>
    <RouterLink to="/" class="logo">
      <h1>Rese-lista</h1>
    </RouterLink>
    <button
      class="menu-toggle"
      aria-label="Open menu"
      aria-expanded="false"
      aria-controls="nav-menu"
    >
      <span></span>
      <span></span>
      <span></span>
    </button>

    <span class="menu-label">Menu</span>

    <nav id="mainnav" class="main-nav">
      <ul>
        <li><RouterLink to="/">Startsida</RouterLink></li>
        <li><RouterLink to="/resor">Resor</RouterLink></li>
        <li><RouterLink to="/info">Info</RouterLink></li>
      </ul>
    </nav>
  </header>
</template>

<script setup>
//Importerar RouterLink för att kunna använda denna för länkar i menyn
import { RouterLink } from "vue-router";
</script>

<style scoped>
header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 15px 7%;
  background: #98472d;
  position: relative;
}

/* LOGOTYP */

h1 {
  display: block;
  object-fit: contain;
  color: #fffaf3;
}

/*meny-label som syns i mobilläge */
.menu-label {
  display: none;
  color: #fffaf3;
  font-weight: bold;
}

/* hamburgermeny */

.menu-toggle {
  display: none;
  background: #98472d;
  border: none;
  border-radius: 8px;
  padding: 10px;
  cursor: pointer;
}

.menu-toggle span {
  display: block;
  width: 24px;
  height: 3px;
  background: #fffaf3;
  margin: 5px 0;
  border-radius: 3px;
}

/* länkar i meny */
.main-nav ul {
  display: flex;
  align-items: center;
  gap: 35px;
  list-style: none;
  margin: 0;
  padding: 0;
}

a {
  text-decoration: none;
  color: #fffaf3;
  font-size: 14px;
  font-weight: bold;
  text-transform: uppercase;
  letter-spacing: 1px;
  transition: 0.3s;
}

a:hover {
  color: #e7b77f;
}

/* Aktiv länk */
.router-link-active:not(.logo) {
  background-color: #d9ece7;
  color: #263f3b;
  padding: 10px;
  border-radius: 10px;
}
</style>
