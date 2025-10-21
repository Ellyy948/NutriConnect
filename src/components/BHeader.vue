<template>
  <!-- ====== Navbar ====== -->
  <nav class="navbar navbar-expand-md navbar-dark bg-dark fixed-top shadow-sm">
    <div class="container d-flex align-items-center justify-content-between">
      <!-- Brand -->
      <router-link to="/" class="navbar-brand d-flex align-items-center">
        <img src="@/components/images/NutriConnect_logo_simple.png" alt="Logo" width="40" height="40" class="me-2" />
        <span>NutriConnect</span>
      </router-link>

      <!-- Hamburger button -->
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarCollapse"
        aria-controls="navbarCollapse" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>

      <!-- Collapsible Menu -->
      <div class="collapse navbar-collapse" id="navbarCollapse">
        <!-- Left Nav Links -->
        <ul class="navbar-nav me-auto mb-2 mb-md-0">
          <li class="nav-item">
            <router-link to="/" class="nav-link" active-class="active" exact>Home</router-link>
          </li>
          <li class="nav-item">
            <router-link to="/about" class="nav-link" active-class="active">About</router-link>
          </li>
          <li class="nav-item">
            <router-link to="/recipelist" class="nav-link" active-class="active">Recipe List</router-link>
          </li>
          <li class="nav-item">
            <router-link to="/events" class="nav-link" active-class="active">Events</router-link>
          </li>
          <li class="nav-item">
            <!-- pending: add events info list beside map, and annotate their locations on map. -->
            <router-link to="/mapview" class="nav-link" active-class="active">Map</router-link>
          </li>
          <li class="nav-item">
            <router-link to="/emailform" class="nav-link" active-class="active">Contact Us</router-link>
          </li>

          <li class="nav-item" v-if="isLoggedIn && userRole === 'admin'">
            <router-link to="/admin" class="nav-link" active-class="active">Dashboard</router-link>
          </li>
        </ul>

        <!-- Search Bar -->
        <form class="d-flex me-3" @submit.prevent="handleSearch">
          <input class="form-control me-2" type="search" placeholder="Search..." aria-label="Search"
            v-model="searchQuery" />
          <button class="btn btn-outline-success" type="submit">
            <img src="@/components/images/search_icon.png" alt="Search" width="20" height="20" />
          </button>
        </form>

        <!-- Profile Dropdown / Auth Buttons -->
        <div v-if="isLoggedIn" class="dropdown text-end">
          <a href="#" class="d-block link-light text-decoration-none dropdown-toggle" id="dropdownUser"
            data-bs-toggle="dropdown" aria-expanded="false">
            <img :src="userPhotoURL || 'https://cdn-icons-png.flaticon.com/512/149/149071.png'" alt="Profile" width="32"
              height="32" class="rounded-circle" />
          </a>
          <ul class="dropdown-menu dropdown-menu-end text-small" aria-labelledby="dropdownUser">
            <li><router-link class="dropdown-item" to="/profile">Profile</router-link></li>
            <li><router-link to="/my-bookings" class="nav-link" active-class="active">My Appointments</router-link></li>
            <li>
              <hr class="dropdown-divider" />
            </li>
            <li><button class="dropdown-item" @click="handleSignOut">Sign out</button></li>
          </ul>
        </div>

        <div v-else class="ms-3">
          <router-link to="/firelogin" class="btn btn-outline-light">Login</router-link>
        </div>
      </div>
    </div>
  </nav>

  <div class="navbar-spacer"></div>
</template>

<script setup lang="ts">
import { getAuth, signOut } from "firebase/auth";
import { getDoc, doc, getFirestore } from "firebase/firestore";
import { onMounted, ref } from "vue";
import { useRouter } from "vue-router";

const searchQuery = ref("");
const isLoggedIn = ref(false);
const userRole = ref("");
const userPhotoURL = ref("");

const router = useRouter();
const auth = getAuth();
const db = getFirestore();

onMounted(() => {
  auth.onAuthStateChanged(async (user) => {
    if (user) {
      isLoggedIn.value = true;
      userPhotoURL.value = user.photoURL || "";
      const userDoc = await getDoc(doc(db, "users", user.uid));
      userRole.value = userDoc.exists() ? userDoc.data().role : "";
    } else {
      isLoggedIn.value = false;
      userRole.value = "";
      userPhotoURL.value = "";
    }
  });
});

const handleSignOut = () => {
  signOut(auth).then(() => router.push("/"));
};

const handleSearch = () => {
  const query = searchQuery.value.trim();
  if (query) {
    router.push({ path: "/search", query: { q: query } });
  }
};
</script>

<style scoped>
/* Slightly space out navbar links */
.nav-link {
  padding: 0.5rem 1rem !important;
}

.dropdown-menu {
  min-width: 150px;
}

.dropdown-item:hover {
  background-color: #f8f9fa;
}
</style>
