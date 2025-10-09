<template>
  <div class="container">
    <header class="d-flex justify-content-center py-3">
      <ul class="nav nav-pills">
        <li class="nav-item">
          <router-link to="/" class="nav-link" active-class="active" aria-current="page">Home</router-link>
        </li>
        <li class="nav-item">
          <router-link to="/about" class="nav-link" active-class="active">About Us</router-link>
        </li>
        <li class="nav-item">
          <router-link to="/addrecipe" class="nav-link" active-class="active">Add Recipe</router-link>
        </li>
        <li class="nav-item">
          <router-link to="/recipelist" class="nav-link" active-class="active">Recipe List</router-link>
        </li>
        <li class="nav-item">
          <router-link to="/getrecipecount" class="nav-link" active-class="active">Get Recipe Count</router-link>
        </li>
        <li class="nav-item">
          <router-link to="/mapview" class="nav-link" active-class="active">Map View</router-link>
        </li>

        <li class="nav-item">
          <router-link to="/dashboard" class="nav-link" active-class="active">Admin Dashboard</router-link>
        </li>

        <li class="nav-item" v-if="!isLoggedIn">
          <router-link to="/firelogin" class="nav-link" active-class="active">Login</router-link>
        </li>
        <li class="nav-item" v-if="isLoggedIn">
          <button @click="handleSignOut" class="btn btn-secondary">Sign Out</button>
        </li>
      </ul>
    </header>
  </div>
</template>

<script setup lang="ts">
import { getAuth, signOut } from "firebase/auth";
import { onMounted, ref } from "vue";
import { useRouter } from 'vue-router';


const isLoggedIn = ref(false);

let auth;
onMounted(() => {
  auth = getAuth();
  auth.onAuthStateChanged((user) => {
    if (user) {
      isLoggedIn.value = true;
      console.log("Current user:", user);
    } else {
      isLoggedIn.value = false;
      console.log("No user is signed in.");
    }
  });
});

const router = useRouter();
const handleSignOut = () => {
  signOut(auth).then(() => {
    router.push('/'); // Redirect to home
  })
}
</script>
