import { createRouter, createWebHashHistory } from "vue-router"
import Home from '../views/HomeView.vue'
import About from '../views/AboutView.vue'
import FirebaseRegisterView from "@/views/FirebaseRegisterView.vue"
import FirebaseSigninView from "@/views/FirebaseSigninView.vue"
import { getAuth, onAuthStateChanged } from "firebase/auth"
import AddRecipeView from "@/views/AddRecipeView.vue"
import { auth, db } from "@/firebase/init"
import { getDoc, doc } from "firebase/firestore"
import RecipeList from "@/components/RecipeList.vue"
import MapView from "@/views/MapView.vue"
import EventBookingView from "@/views/EventBookingView.vue"
import adminRoutes from "./adminRoutes.js"
import EventDetailView from "@/views/showdetails/EventDetailView.vue"
import UserAppointmentsView from "@/views/User/UserAppointmentsView.vue"
import BookEventView from "@/views/BookEventView.vue"
import SearchView from "@/views/SearchView.vue"
import ProfileView from "@/views/ProfileView.vue"
import EmailForm from "@/views/EmailForm.vue"
import RecipeDetailView from "@/views/showdetails/RecipeDetailView.vue"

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
  ...adminRoutes,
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
    path: "/addrecipe",
    name: "AddRecipe",
    component: AddRecipeView,
    meta: { requiresAuth: true, roles: ['admin', 'user'] }
  },
  {
    path: "/recipelist",
    name: "RecipeList",
    component: RecipeList
  },
  {
    path: "/mapview",
    name: "MapView",
    component: MapView
  },
  {
    path: "/events",
    name: "Events",
    component: EventBookingView
  },
  {
    path: '/events/:id',
    name: 'event-detail',
    component: EventDetailView,
    props: true
  },
  {
    path: "/bookevent/:id",
    name: "BookEvent",
    component: BookEventView
  },
  {
    path: "/my-bookings",
    name: "MyBookings",
    component: UserAppointmentsView,
    meta: { requiresAuth: true, roles: ['admin', 'user'] }
  },
  {
    path: "/search",
    name: "Search",
    component: SearchView
  },
  {
    path: "/profile",
    name: "Profile",
    component: ProfileView
  },
  {
    path: "/emailform",
    name: "EmailForm",
    component: EmailForm
  },
  {
    path: "/recipelist/:id",
    name: "RecipeDetail",
    component: RecipeDetailView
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

router.beforeEach(async (to, from, next) => {
  const requiresAuth = to.matched.some(record => record.meta.requiresAuth)
  const allowedRoles = to.meta.roles

  if (requiresAuth) {
    const user = await getCurrentUser()
    if (!user) {
      alert("You must be logged in to access this page.")
      next('/firelogin')
    } else {
      const userRef = doc(db, "users", user.uid)
      const userDoc = await getDoc(userRef)

      if (!userDoc.exists()) {
        alert("No user profile found. Please contact admin.")
        next("/firelogin")
        return
      }

      const userRole = userDoc.data().role
      if (allowedRoles && !allowedRoles.includes(userRole)) {
        alert("You do not have permission to access this page.")
        next('/')
      } else {
        next()
      }
    }
  } else {
    next()
  }
})



export default router