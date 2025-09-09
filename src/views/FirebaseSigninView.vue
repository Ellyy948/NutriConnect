<script setup>
import { ref } from 'vue'
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth'
import { useRouter } from 'vue-router'
const router = useRouter()
const auth = getAuth()
const email = ref('')
const password = ref('')
const login = () => {
    signInWithEmailAndPassword(auth, email.value, password.value)
        .then((data) => {
            // Login successful
            console.log('Firebase Login Successful!');
            router.push('/dashboard')
            console.log(auth.currentUser) 
        })
        .catch((error) => {
            console.error(error.code)
        })
}

</script>

<template>
    <div class="container mt-5">
        <div class="row">
            <h1 class="text-center">Login with Account</h1>
            <p class="text-center"><input type="text" placeholder="Email" v-model="email" /></p>
            <p class="text-center"><input type="password" placeholder="Password" v-model="password" /></p>
            <p class="text-center"><button type="button" class="btn btn-secondary" @click="login">Login</button></p>
            <p class="text-center">
              <router-link to="/fireregister">Don't have an account? Register</router-link>
            </p>
        </div>
    </div>
</template>