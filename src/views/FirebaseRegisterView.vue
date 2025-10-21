<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { db, auth } from '../firebase/init.js'
import { doc, setDoc, serverTimestamp } from 'firebase/firestore'
import { useRouter } from 'vue-router'
const router = useRouter()

const formData = ref({
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  confirmPassword: '',
  state: '',
  postcode: ''
})

const errors = ref({
  firstName: null,
  lastName: null,
  email: null,
  password: null,
  confirmPassword: null,
  state: null,
  postcode: null
})

const isSigningUp = ref(false)
const errorMsg = ref('')

// validation functions (name, email, password, confirm password, state, postcode)
const validateName = (blur) => {
  if (formData.value.firstName.length < 1) {
    if (blur) errors.value.firstName = 'First name must be at least 1 character.'
  } else {
    errors.value.firstName = null
  }
  if (formData.value.lastName.length < 1) {
    if (blur) errors.value.lastName = 'Last name must be at least 1 character.'
  } else {
    errors.value.lastName = null
  }
}

const validatePassword = (blur) => {
  const password = formData.value.password
  const minLength = 8
  const hasUpperCase = /[A-Z]/.test(password)
  const hasLowerCase = /[a-z]/.test(password)
  const hasNumber = /\d/.test(password)
  const hasSpecialChar = /[@$!%*?&]/.test(password)

  if (password.length < minLength) {
    if (blur) errors.value.password = `Password must be at least ${minLength} characters long.`
  } else if (!hasUpperCase) {
    if (blur) errors.value.password = 'Password must contain at least one uppercase letter.'
  } else if (!hasLowerCase) {
    if (blur) errors.value.password = 'Password must contain at least one lowercase letter.'
  } else if (!hasNumber) {
    if (blur) errors.value.password = 'Password must contain at least one number.'
  } else if (!hasSpecialChar) {
    if (blur) errors.value.password = 'Password must contain at least one special character.'
  } else {
    errors.value.password = null
  }
}

const validateConfirmPassword = (blur) => {
  if (formData.value.confirmPassword !== formData.value.password) {
    if (blur) errors.value.confirmPassword = 'Passwords do not match.'
  } else {
    errors.value.confirmPassword = null
  }
}

const validateEmail = (blur) => {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!formData.value.email) {
    if (blur) errors.value.email = 'Email is required.'
  } else if (!emailPattern.test(formData.value.email)) {
    if (blur) errors.value.email = 'Invalid email format. Please enter a valid email address.'
  } else {
    errors.value.email = null
  }
}

const validateState = (blur) => {
  if (!formData.value.state) {
    if (blur) errors.value.state = 'Please select your state.'
  } else {
    errors.value.state = null
  }
}

const validatePostcode = (blur) => {
  const postcodePattern = /^\d{4}$/
  if (!formData.value.postcode) {
    if (blur) errors.value.postcode = 'Postcode is required.'
  } else if (!postcodePattern.test(formData.value.postcode)) {
    if (blur) errors.value.postcode = 'Invalid postcode format. Please enter a 4-digit postcode.'
  } else {
    errors.value.postcode = null
  }
}

const clearForm = () => {
  formData.value = {
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    state: '',
    postcode: ''
  }
}

const submitForm = () => {
  validateName(true)
  validateEmail(true)
  validatePassword(true)
  validateConfirmPassword(true)
  validateState(true)
  validatePostcode(true)
  return !errors.value.firstName && !errors.value.lastName && !errors.value.email &&
    !errors.value.password && !errors.value.confirmPassword && !errors.value.state && !errors.value.postcode
}

// store user accounts in Firestore 'users' collection
const register = async (userUid) => {
  try {
    await setDoc(doc(db, 'users', userUid), {
      firstName: formData.value.firstName,
      lastName: formData.value.lastName,
      email: formData.value.email,
      state: formData.value.state,
      postcode: formData.value.postcode,
      role: 'user',
      createdAt: serverTimestamp(),
    })
  } catch (e) {
    console.error('Error when registering user:', e)
    isSigningUp.value = false
    errorMsg.value = 'Failed to save user info. Please try again.'
  }
}

// handle form submission
const handleRegister = async () => {
  errorMsg.value = ''

  if (!isOnline.value) {
    alert('You are offline — registration data is saved locally.')
    return
  }
  if (!submitForm()) return
  isSigningUp.value = true
  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      formData.value.email,
      formData.value.password
    )
    await register(userCredential.user.uid)
    localStorage.removeItem(pendingRegisterKey)
    clearForm()
    router.push('/')
  } catch (e) {
    errorMsg.value = e.message
    isSigningUp.value = false
  }
}

// Add Online/Offline Detection
const isOnline = ref(navigator.onLine)

const updateStatus = () => {
  isOnline.value = navigator.onLine
}

onMounted(() => {
  window.addEventListener('online', updateStatus)
  window.addEventListener('offline', updateStatus)
})

onUnmounted(() => {
  window.removeEventListener('online', updateStatus)
  window.removeEventListener('offline', updateStatus)
})

const pendingRegisterKey = 'pendingRegister'

// Load any saved data
onMounted(() => {
  const savedData = localStorage.getItem(pendingRegisterKey)
  if (savedData) {
    Object.assign(formData.value, JSON.parse(savedData))
  }
})

// Watch form changes and save to localStorage
watch(formData, (newVal) => {
  localStorage.setItem(pendingRegisterKey, JSON.stringify(newVal))
}, { deep: true })


</script>

<template>
  <section class="h-100 register-bg">
    <div class="container py-5 h-100">
      <div class="row d-flex justify-content-center align-items-center h-100">
        <div class="col">
          <div class="card card-registration">
            <div class="row g-0">
              <!-- Left Image -->
              <div class="col-xl-6 d-none d-xl-block register-image">
                <img src="@/components/images/login2.jpg" alt="Registration image" class="img-fluid" />
              </div>

              <!-- Right Form -->
              <div class="col-xl-6">
                <div class="card-body p-4 text-black">
                  <h3 class="mb-5 fw-bold text-uppercase">User Registration Form</h3>

                  <div v-if="!isOnline" class="alert alert-warning text-center mb-3" role="alert">
                    ⚠️ You are offline. Registration data will be saved locally.
                  </div>

                  <form @submit.prevent="handleRegister">
                    <!-- First/Last name -->
                    <div class="row mb-3">
                      <div class="col-md-6 mb-4">
                        <div class="form-group">
                          <label for="firstname">First Name</label>
                          <input type="text" id="firstame" class="form-control" @blur="() => validateName(true)"
                            @input="() => validateName(false)" v-model="formData.firstName" />
                          <div v-if="errors.firstName" class="text-danger mt-1">{{ errors.firstName }}</div>
                        </div>
                      </div>
                      <div class="col-md-6 mb-4">
                        <div class="form-group">
                          <label for="lastName">Last name</label>
                          <input type="text" id="lastName" class="form-control" @blur="() => validateName(true)"
                            @input="() => validateName(false)" v-model="formData.lastName" />
                          <div v-if="errors.lastName" class="text-danger mt-1">{{ errors.lastName }}</div>
                        </div>
                      </div>
                    </div>

                    <!-- Email -->
                    <div class="form-group mb-4">
                      <label for="email">Email</label>
                      <input type="email" id="email" class="form-control" @blur="() => validateEmail(true)"
                        @input="() => validateEmail(false)" v-model="formData.email" />
                      <div v-if="errors.email" class="text-danger mt-1">{{ errors.email }}</div>
                    </div>

                    <!-- Password / Confirm Password -->
                    <div class="row mb-3">
                      <div class="col-md-6 mb-4">
                        <div class="form-group">
                          <label for="password">Password</label>
                          <input type="password" id="password" class="form-control" @blur="() => validatePassword(true)"
                            @input="() => validatePassword(false)" v-model="formData.password" />
                          <div v-if="errors.password" class="text-danger mt-1">{{ errors.password }}</div>
                        </div>
                      </div>
                      <div class="col-md-6 mb-4">
                        <div class="form-group">
                          <label for="confirm-password">Confirm Password</label>
                          <input type="password" id="confirm-password" class="form-control"
                            @blur="() => validateConfirmPassword(true)" @input="() => validateConfirmPassword(false)"
                            v-model="formData.confirmPassword" />
                          <div v-if="errors.confirmPassword" class="text-danger mt-1">{{ errors.confirmPassword }}</div>
                        </div>
                      </div>
                    </div>

                    <!-- State & Postcode -->
                    <div class="row mb-3">
                      <div class="col-md-6 mb-4">
                        <div class="form-group">
                          <label for="state">State</label>
                          <select class="form-select" id="state" @blur="() => validateState(true)"
                            @input="() => validateState(false)" v-model="formData.state">
                            <option>NSW</option>
                            <option>VIC</option>
                            <option>QLD</option>
                            <option>WA</option>
                            <option>SA</option>
                            <option>TAS</option>
                            <option>ACT</option>
                            <option>NT</option>
                          </select>
                          <div v-if="errors.state" class="text-danger mt-1">{{ errors.state }}</div>
                        </div>
                      </div>

                      <div class="form-group col-md-6 mb-4">
                        <label for="postcode">PostCode</label>
                        <input type="text" id="postcode" class="form-control" @blur="() => validatePostcode(true)"
                          @input="() => validatePostcode(false)" v-model="formData.postcode" />
                        <div v-if="errors.postcode" class="text-danger mt-1">{{ errors.postcode }}</div>
                      </div>
                    </div>

                    <!-- Buttons -->
                    <div class="d-flex justify-content-end pt-3">
                      <button type="reset" class="btn btn-light btn-lg" @click="clearForm">Reset all</button>
                      <button type="submit" class="btn btn-warning btn-lg ms-2" :disabled="isSigningUp">
                        {{ isSigningUp ? 'Registering...' : 'Submit form' }}
                      </button>
                    </div>
                    <div class="text-danger mt-3" v-if="errorMsg">{{ errorMsg }}</div>
                    <div class="mt-3">
                      <router-link to="/firelogin">Already have an account? Login here</router-link>
                    </div>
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
.register-bg {
  background-color: #ddc264;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
}

.card-registration {
  border-radius: 1rem;
  overflow: hidden;
  max-height: 90vh;
}

.register-image img {
  height: 100%;
  width: 100%;
  object-fit: cover;
}

/* Form labels */
.form-label {
  font-weight: 500;
}

/* Buttons */
.btn-warning {
  background-color: #ffc107;
  border: none;
}

.btn-warning:hover {
  background-color: #e0a800;
}

/* Text tweaks */
.text-uppercase {
  letter-spacing: 1px;
}
</style>