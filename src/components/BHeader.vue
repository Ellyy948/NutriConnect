<template>
    <div class="container">
        <header class="d-flex justify-content-center py-3">
            <ul class="nav nav-pills">
                <li class="nav-item">
                    <router-link to="/" class="nav-link" active-class="active" aria-current="page"
                    >Home</router-link>
                </li>
                <li class="nav-item">
                    <router-link to="/about" class="nav-link" active-class="active">About Us</router-link>
                </li>
                <li class="nav-item">
                    <router-link to="/login" class="nav-link" active-class="active">Login</router-link>
                </li>
                <li class="nav-item">
                    <router-link to="/register" class="nav-link" active-class="active">Registration</router-link>
                </li>
                <li class="nav-item">
                    <router-link to="/fireregister" class="nav-link" active-class="active">Firebase Registration</router-link>
                </li>
                <li class="nav-item">
                    <router-link to="/firelogin" class="nav-link" active-class="active">Firebase Login</router-link>
                </li>

                <li class="nav-item">
                    <button @click="handleSignOut" v-if="isLoggedIn">Sign Out</button>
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
    router.push('/'); // Redirect to home or login page after sign out
  })
}
</script>

