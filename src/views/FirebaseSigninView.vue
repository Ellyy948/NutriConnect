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
    .then(() => {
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
  <section class="vh-100 signin-bg">
    <div class="container py-5 h-100">
      <div class="row d-flex justify-content-center align-items-center h-100">
        <div class="col col-xl-10">
          <div class="card signin-card">
            <div class="row g-0">
              <!-- Left Image -->
              <div class="col-md-6 col-lg-5 d-none d-md-block signin-image">
                <img src="https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-login-form/img1.webp"
                  alt="login form" class="img-fluid" />
              </div>

              <!-- Right Form -->
              <div class="col-md-6 col-lg-7 d-flex align-items-center">
                <div class="card-body p-4 p-lg-5 text-black">

                  <form @submit.prevent="login">
                    <div class="d-flex align-items-center mb-3 pb-1">
                      <i class="fas fa-cubes fa-2x me-3 logo-icon"></i>
                      <img src="@/components/images/NutriConnect_logo_simple.png" alt="Logo" width="40" height="40"
                        class="me-2" />
                      <span class="h1 fw-bold mb-0">NutriConnect</span>
                    </div>

                    <h5 class="fw-normal mb-3 pb-3 signin-title">Sign into your account</h5>

                    <div class="form-outline mb-4">
                      <input type="email" id="email" class="form-control form-control-lg" v-model="email" required
                        autocomplete="username" />
                      <label class="form-label" for="email">Email address</label>
                    </div>

                    <div class="form-outline mb-4">
                      <input type="password" id="password" class="form-control form-control-lg" v-model="password"
                        required autocomplete="current-password" />
                      <label class="form-label" for="password">Password</label>
                    </div>

                    <div class="pt-1 mb-4">
                      <button type="submit" class="btn btn-dark btn-lg btn-block">Login</button>
                    </div>

                    <a class="small text-muted" href="#!">Forgot password?</a>
                    <p class="mb-5 pb-lg-2 signin-register">
                      Don't have an account?
                      <router-link to="/fireregister">Register here</router-link>
                    </p>
                    <a href="#!" class="small text-muted">Terms of use.</a>
                    <a href="#!" class="small text-muted">Privacy policy</a>
                  </form>

                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Background */
.signin-bg {
  background-color: #9A616D;
  height: 100vh;
}

/* Card */
.signin-card {
  border-radius: 1rem;
}

/* Image */
.signin-image img {
  border-radius: 1rem 0 0 1rem;
}

/* Logo Icon */
.logo-icon {
  color: #ff6219;
}

/* Signin Title */
.signin-title {
  letter-spacing: 1px;
}

/* Register Link Text */
.signin-register {
  color: #393f81;
}

.signin-register a {
  color: #393f81;
}
</style>
