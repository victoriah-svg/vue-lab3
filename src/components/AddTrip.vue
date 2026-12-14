<template>
  <!--prevent är inbyggt , kör preventdefault, sidan laddas inte om när form postas, vad ska hända? 
    vi kallar funktionen addTodo när formuläret submittas-->
  <form @submit.prevent="addTodo">
    <label for="addtodo">Lägg till land</label>
    <br />
    <input type="text" name="addtodo" id="addtodo" v-model="country" />
    <br />
    <label for="addcity">Lägg till stad</label>
    <input type="text" name="addcity" id="addcity" v-model="city" />
    <br />
    <label for="addcity">Har du besökt staden?</label>
    <input type="text" name="addvisited" id="addvisited" v-model="visited" />
    <br />
    <label for="addcode">Landskod</label>
    <input type="text" name="addcode" id="addcode" v-model="visited" />
    <br />
    <input type="submit" value="lägg till" />
  </form>
</template>

<script setup>
//reaktiv data eftersom triggar förändringar i gränssnittet beroende på värdet
import { ref } from "vue";

//Variabler för two-way-binding med inputs i formuläret
// inputfältet land
const country = ref("");
// inputfältet stad
const city = ref("");
// inputfältet visited
const visited = ref("");
// inputfältet landskod
const countryCode = ref("");
//och error för felmeddelanden
const error = ref("");
</script>

<style scoped>
form {
  background-color: #fffaf3;
  max-width: 450px;
  margin: 30px auto;
  padding: 30px;
  border-radius: 12px;
  border: 1px solid #e7d5c4;
  box-shadow: 0 4px 12px rgba(38, 63, 59, 0.1);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

/* Etiketter */
form label {
  color: #263f3b;
  font-weight: bold;
  font-size: 15px;
  margin-top: 8px;
}

/* Inputfält */
form input[type="text"] {
  padding: 12px;
  border: 1px solid #d6c3b2;
  border-radius: 8px;
  background-color: #ffffff;
  color: #263f3b;
  font-size: 15px;
  outline: none;
  transition: 0.2s ease;
}

/* När användaren klickar i ett fält */
form input[type="text"]:focus {
  border-color: #98472d;
  box-shadow: 0 0 0 3px rgba(152, 71, 45, 0.12);
}

/* Skicka-knappen */
form input[type="submit"] {
  background-color: #98472d;
  color: #fffaf3;
  border: none;
  border-radius: 8px;
  padding: 13px;
  margin-top: 15px;
  font-size: 15px;
  font-weight: bold;
  text-transform: uppercase;
  letter-spacing: 1px;
  cursor: pointer;
  transition: 0.3s ease;
}

/* Hover på knappen */
form input[type="submit"]:hover {
  background-color: #263f3b;
}

/* Mobilanpassning */
@media (max-width: 480px) {
  form {
    margin: 20px 15px;
    padding: 22px;
  }
}
</style>
