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
      // login
      console.log('Firebase Login Successful!')
      alert('Login successful!')
      router.push('/addrecipe')
    })
    .catch((error) => {
      console.error(error.code)
      alert('Login failed: ' + error.message)
    })
}

</script>

<template>
  <div class="container mt-5">
    <div class="row justify-content-center">
      <div class="col-md-6">
        <div class="card shadow">
          <div class="card-body">
            <h2 class="text-center mb-4">Sign In</h2>
            <form @submit.prevent="login">
              <div class="mb-3">
                <label for="email" class="form-label">Email address</label>
                <input
                  type="email"
                  id="email"
                  class="form-control"
                  v-model="email"
                  required
                  autocomplete="username"
                />
              </div>
              <div class="mb-3">
                <label for="password" class="form-label">Password</label>
                <input
                  type="password"
                  id="password"
                  class="form-control"
                  v-model="password"
                  required
                  autocomplete="current-password"
                />
              </div>
              <div class="d-grid gap-2">
                <button
                  type="submit"
                  class="btn btn-primary"
                >
                  {{ 'Sign In' }}
                </button>
              </div>
            </form>
            <div class="text-center mt-3">
              <router-link to="/fireregister">Don't have an account? Register</router-link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>