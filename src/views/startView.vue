<template>
  <!--Hero-komponent-->
  <Hero />
  <div class="page-content">
    <h1>Startsida</h1>
    <section>
      <h2>Info om mitt intresse</h2>
      <p>
        Jag älskar att resa och på den här sidan kan du lägga till olika resmål
        som hanteras av ett API jag själv gjort med hjälp av ramverket Hapi. Det
        går att skapa en lista med både resmål du besökt men även de som du ej
        besökt än. Det går även att ta bort resor från listan. Trevlig resa!
      </p>
      <button>
        <RouterLink to="/resor">Se och hantera din reslista</RouterLink>
      </button>
    </section>
  </div>
</template>

<script setup>
//Hämtar in hero-komponent
import Hero from "@/components/Hero.vue";
</script>

<style scoped>
.page-content {
  max-width: 1200px;
  margin: 0 auto;
}

h1 {
  font-size: 2em;
  margin-top: 2em;
}

button {
  display: inline-block;
  margin-bottom: 2em;
  background-color: #98472d;
  text-decoration: none;
  padding: 15px 26px;
  border-radius: 50px;
  font-weight: bold;
  transition: 0.3s;
  border: none;

  box-shadow:
    0 5px 14px rgba(120, 65, 42, 0.22),
    0 2px 4px rgba(38, 63, 59, 0.1);
}

a {
  color: #ffffff;
  text-decoration: none;
}

@media (max-width: 1199px) {
  .page-content {
    padding: 35px 7%;
  }
}
</style>
