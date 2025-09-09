import { createRouter, createWebHashHistory } from "vue-router"
import { isAuthenticated } from '@/auth/auth.js'
import Home from '../views/HomeView.vue'
import About from '../views/AboutView.vue'
import Login from '@/views/LoginView.vue'
import Dashboard from '../views/DashboardView.vue'
import Register from '@/views/RegisterView.vue'
import FirebaseRegisterView from "@/views/FirebaseRegisterView.vue"
import FirebaseSigninView from "@/views/FirebaseSigninView.vue"
import { getAuth, onAuthStateChanged } from "firebase/auth"
import AddBookView from "@/views/AddBookView.vue"

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/about',
    name: 'About',
    component: About
  },
  {
    path: '/login',
    name: 'Login',
    component: Login
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: Dashboard,
    meta: { requiresAuth: true }
  },
  {
    path: '/register',
    name: 'Register',
    component: Register
  },
  {
    path: '/fireregister',
    name: 'FireRegister',
    component: FirebaseRegisterView
  },
  {
    path: '/firelogin',
    name: 'FireLogin',
    component: FirebaseSigninView
  },
  {
    path: "/addbook",
    name: "AddBook",
    component: AddBookView
  }
]

const router = createRouter({
    history: createWebHashHistory(),
    routes
})

const getCurrentUser = () => {
    return new Promise((resolve, reject) => {
        const removeListener = onAuthStateChanged(
            getAuth(),
            (user) => {
                removeListener()
                resolve(user)
            },
            reject
        )
    })
}


router.beforeEach(async(to, from, next) => {
    if (to.matched.some((record) => record.meta.requiresAuth)) {
        if (await getCurrentUser()) {
            next()
        } else {
            alert("You must be logged in to access this page.")
            next("/firelogin")
        } 
    } else {
        next() 
    }
})

export default router