import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
//importerar in main.css-filen (övergripande gemensam css)
import "./assets/main.css"

const app = createApp(App)

app.use(router)

app.mount('#app')
