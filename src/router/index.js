import { createRouter, createWebHistory } from "vue-router";
//importerar vyerna
import startView from "@/views/startView.vue";
import tripView from "@/views/tripView.vue";
import infoView from "@/views/infoView.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      //definierar sökväg, namn och vilken komponent som ska kopplas till varje route
      path: "/",
      name: "start",
      component: startView,
    },
    {
      path: "/resor",
      name: "resor",
      component: tripView
    },
    {
      path: "/info",
      name: "info om uppgiften",
      component: infoView
    },
  ],
});

export default router;
