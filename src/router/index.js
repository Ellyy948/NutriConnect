import { createRouter, createWebHistory } from "vue-router"
import { isAuthenticated } from '@/auth/auth.js'
import Home from '../views/HomeView.vue'
import About from '../views/AboutView.vue'
import Login from '@/views/LoginView.vue'
import Dashboard from '../views/DashboardView.vue'
import Register from '@/views/RegisterView.vue'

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
  }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

router.beforeEach((to, from, next) => {
    if (to.meta.requiresAuth && !isAuthenticated.value) {
        next('/login')
    } else {
        next()
    }
})

export default router