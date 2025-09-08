import 'bootstrap/dist/css/bootstrap.min.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import PrimeVue from 'primevue/config'
import Aura from '@primeuix/themes/aura'

const app = createApp(App)
app.use(router)
app.mount('#app')
app.use(PrimeVue, {
    theme: {
        preset: Aura
    },
})

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBktt87zc77QCPspF2h6uo9XHFQoCHa6W0",
  authDomain: "yushu-nutriconnect.firebaseapp.com",
  projectId: "yushu-nutriconnect",
  storageBucket: "yushu-nutriconnect.firebasestorage.app",
  messagingSenderId: "337377607089",
  appId: "1:337377607089:web:ad80417ae794b82258d190"
};

// Initialize Firebase
initializeApp(firebaseConfig);