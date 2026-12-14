<script setup>
//Importerar RouterLink för att kunna använda denna för länkar i menyn
import { RouterLink } from "vue-router";
// importerar in - för reaktiv data eftersom triggar förändringar i gränssnittet beroende på värdet
import { ref } from "vue";

// Responsiv meny
const menuOpen = ref(false); //reaktiva datan

//funktion för att öppna och stänga hamburgermeny - anropas vid klick på menyknapp
function toggleMenu() {
  //ändrar värdet på menuOpen
  menuOpen.value = !menuOpen.value;
}
</script>

<template>
  <header>
    <RouterLink to="/" class="logo">
      <h1>Rese-lista</h1>
    </RouterLink>
    <div class="menu-container">
      <span class="menu-label">Menu</span>
      <!--händelselyssnare på klick - anropar funktion som ändrar värdet på menuOpen-->
      <button
        class="menu-toggle"
        aria-label="Open menu"
        @click="toggleMenu"
        :aria-expanded="menuOpen"
        :aria-label="menuOpen ? 'Stäng meny' : 'Öppna meny'"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>
    <nav id="mainnav" class="main-nav" :class="{ open: menuOpen }">
      <ul>
        <li><RouterLink to="/">Startsida</RouterLink></li>
        <li><RouterLink to="/resor">Resor</RouterLink></li>
        <li><RouterLink to="/info">Info</RouterLink></li>
      </ul>
    </nav>
  </header>
</template>

<style scoped>
header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 15px 7%;
  background: #98472d;
  position: relative;
  z-index: 10;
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

@media (max-width: 768px) {
  .menu-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-left: auto;
  }

  .menu-toggle {
    display: block;
    margin-top: 0;
  }

  .menu-label {
    display: block;
  }

  header {
    padding: 18px 6%;
    justify-content: space-between;
    gap: 10px;
  }

  .main-nav {
    display: none;
    position: absolute;
    background: #fffaf3;
    top: 100%;
    left: 6%;
    right: 6%;
    padding: 20px;
    border-radius: 12px;
  }

  .main-nav.open {
    display: block;
  }

  ul {
    flex-direction: column;
    align-items: flex-start;
    gap: 22px;
  }

  a {
    color: #263f3b;
    font-size: 15px;
  }

  .router-link-active:not(.logo) {
    color: #98472d;
    background-color: #f1e6d8;
  }
}
</style>
