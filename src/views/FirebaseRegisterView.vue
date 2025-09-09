<script setup>
import { ref } from 'vue'
import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth'
import { useRouter } from 'vue-router'
const router = useRouter()
const auth = getAuth()
const email = ref('')
const password = ref('')
const register = () => {
    createUserWithEmailAndPassword(auth, email.value, password.value)
        .then((data) => {
            // Registration successful
            console.log('Firebase Registration Successful!');
            router.push('/fireregister') // Redirect to register page after successful registration
        })
        .catch((error) => {
            console.error(error.code)
        })
}

</script>

<template>
    <div class="container mt-5">
        <div class="row">
            <h1 class="text-center">Create an Account</h1>
            <p class="text-center"><input type="text" placeholder="Email" v-model="email" /></p>
            <p class="text-center"><input type="password" placeholder="Password" v-model="password" /></p>
            <p class="text-center"><button type="button" class="btn btn-secondary" @click="register">Save to Firebase</button></p>
            <p class="text-center">
              <router-link to="/firelogin">Already have an account? Login</router-link>
            </p>
        </div>
    </div>
</template>