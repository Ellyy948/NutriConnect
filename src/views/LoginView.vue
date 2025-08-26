<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { isAuthenticated } from '../auth/auth.js'

const router = useRouter()

const formData = ref({
  username: '',
  password: ''
})

const submitForm = () => {
  if (formData.value.username === 'admin' && formData.value.password === 'Password@123') {
    isAuthenticated.value = true
    router.push('/dashboard') // Redirect to about page after successful login
  } else {
    alert('Invalid username or password')
  }
}

const errors = ref({
  username: '',
  password: ''
})


</script>

<template>
    <div class="container mt-5">
        <div class="row">
            <div class="col-md-6 offset-md-3">
                <h1 class="text-center">Login</h1>
                <form @submit.prevent="submitForm">
                    <div class="row mb-3">
                        <label for="username" class="form-label">Username</label>
                        <input 
                        type="text" 
                        id="username" 
                        v-model="formData.username" 
                        class="form-control" required>
                        <div v-if="errors.username" class="text-danger">{{ errors.username }}</div>
                    </div>
                    <div class="mb-3">
                        <label for="password" class="form-label">Password</label>
                        <input 
                        type="password" 
                        id="password" 
                        v-model="formData.password" 
                        class="form-control" required>
                        <div v-if="errors.password" class="text-danger">{{ errors.password }}</div>
                    </div>
                    <button type="submit" class="btn btn-primary w-100">Login</button>
                </form>
            </div>
        </div>
    </div>
</template>

<style scoped>
</style>

