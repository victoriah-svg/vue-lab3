<template>
  <!--prevent är inbyggt , kör preventdefault, sidan laddas inte om när form postas, vad ska hända? 
    vi kallar funktionen addTodo när formuläret submittas-->
  <form @submit.prevent="addTrip">
    <label for="addtodo">Lägg till land</label>
    <br />
    <input type="text" name="addtodo" id="addtodo" v-model="country" />
    <br />
    <label for="addcity">Lägg till stad</label>
    <input type="text" name="addcity" id="addcity" v-model="city" />
    <br />
    <label for="visited">Har du besökt staden?</label>
    <select id="visited" v-model="visited">
      <option :value="true">Ja</option>
      <option :value="false">Nej</option>
    </select>
    <label for="addcode">Landskod</label>
    <input type="text" name="addcode" id="addcode" v-model="countryCode" />
    <br />
    <input type="submit" value="lägg till" />
  </form>
  <!--använder v-if if-sats som kollar om error = true (tom array om false)
  kallas conditional rendering-->
  <div class="error" v-if="error.length">
    <!--Skriver ut meddelanden så länge som det finns-->
    <p v-for="(message, index) in error" :key="index">
      {{ message }}
    </p>
  </div>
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
const visited = ref(true);
// inputfältet landskod
const countryCode = ref("");
//och error-array för felmeddelanden
const error = ref([]);

//definierar emit som kallar på funktion - kan tas emot i parentkomponenten
const emits = defineEmits(["refreshTrips"]);

//funktion som lägger till resa
const addTrip = async () => {
  error.value = []; //tömmer error

  //kolla att fält country ej tomt , finns ngt i variabeln country
  if (country.value.length < 3) {
    //pushar till error
    error.value.push("Land måste vara minst 3 tecken");
  }

  //kolla att fält city ej tomt , finns ngt i variabeln city
  if (city.value.length < 4) {
    //pushar till error
    error.value.push("Stad måste vara minst 4 tecken");
  }

  //kolla att fält landskod ej tomt
  if (countryCode.value.length < 1 || Number.isInteger(countryCode.value)) {
    error.value.push("Landskod måste vara siffra och minst 2 tecken");
  }

  //Om allt korrekt ifyllt
  if (error.value.length === 0) {
    console.log("Arrayen är tom!");

    //skapar objekt för body i anrop
    const data = {
      country: country.value,
      city: city.value,
      countrycode: countryCode.value,
      visited: visited.value,
    };

    //gör anrop för att lägga till resa
    try {
      const res = await fetch("https://lab2-2fullstack.onrender.com/trips", {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify(data),
      });

      //om response är okej
      if (res.ok) {
        //kör den här funktionen om allt är ok
        emits("refreshTrips");
        //rensa fält (måste göras manuellt eftersom ingen sidomladdning körs efter postat formulär)
        country.value = "";
        city.value = "";
        countryCode.value = "";
        visited.value = true;
      }
    } catch (error) {
      console.log("There was an error: " + error);
    }
  }
};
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

/* Select-meny */
form select {
  padding: 12px;
  border: 1px solid #d6c3b2;
  border-radius: 8px;
  background-color: #ffffff;
  color: #263f3b;
  font-size: 15px;
  outline: none;
  cursor: pointer;
  transition: 0.2s ease;
}

/* När användaren klickar på select */
form select:focus {
  border-color: #98472d;
  box-shadow: 0 0 0 3px rgba(152, 71, 45, 0.12);
}

/* Hover */
form select:hover {
  border-color: #98472d;
}

/* Felmeddelanden */
.error {
  color: #98472d;
  background-color: #fffaf3;
  border: 1px solid #98472d;
  border-radius: 8px;
  padding: 12px 20px;
  max-width: 450px;
  margin: 15px auto;
}

.error p {
  margin: 5px 0;
}

/* Mobilanpassning */
@media (max-width: 480px) {
  form {
    margin: 20px 15px;
    padding: 22px;
  }
}
</style>
