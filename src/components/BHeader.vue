<template>
  <!-- ====== Navbar ====== -->
  <nav class="navbar navbar-expand-md navbar-dark fixed-top bg-dark">
    <div class="container">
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
            <router-link to="/addrecipe" class="nav-link" active-class="active">Add Recipe</router-link>
          </li>
          <!-- <li class="nav-item">
          <router-link to="/mapview" class="nav-link" active-class="active">Map View</router-link>
        </li> -->

          <li class="nav-item" v-if="isLoggedIn && userRole === 'admin'">
            <router-link to="/dashboard" class="nav-link" active-class="active">Dashboard</router-link>
            <!-- <router-link to="/admin/dashboard" class="nav-link" active-class="active">Dashboard</router-link> -->
          </li>
        </ul>

        <!-- Search Form -->
        <form class="d-flex" @submit.prevent>
          <input class="form-control me-2" type="search" placeholder="Search" aria-label="Search"
            v-model="searchQuery" />
          <button class="btn btn-outline-success" type="submit">
            <img src="@/components/images/search_icon.png" alt="Search" width="20" height="20" />
          </button>
        </form>

        <li class="nav-item" v-if="!isLoggedIn">
          <router-link to="/firelogin" class="btn btn-secondary" active-class="active">Login</router-link>
        </li>
        <li class="nav-item" v-if="isLoggedIn">
          <button @click="handleSignOut" class="btn btn-secondary">Sign Out</button>
        </li>
      </div>
    </div>
  </nav>

  <div class="navbar-spacer"></div>
</template>

<script setup lang="ts">
import { getAuth, signOut } from "firebase/auth";
import { getDoc, doc, getFirestore } from "firebase/firestore";
import { onMounted, ref } from "vue";
import { useRouter } from 'vue-router';

const searchQuery = ref('')
const isLoggedIn = ref(false);
const userRole = ref('');

const router = useRouter();
const auth = getAuth();
const db = getFirestore();

onMounted(() => {
  auth.onAuthStateChanged(async (user) => {
    if (user) {
      isLoggedIn.value = true;
      const userDoc = await getDoc(doc(db, "users", user.uid));
      userRole.value = userDoc.exists() ? userDoc.data().role : '';
    } else {
      isLoggedIn.value = false;
      userRole.value = '';
    }
  });
});

const handleSignOut = () => {
  signOut(auth).then(() => router.push('/'));
};
</script>

<style scoped>
.navbar-spacer {
  height: 70px;
}

@media (max-width: 768px) {
  .navbar-spacer {
    height: 100px;
  }
}

.navbar-brand {
  font-weight: bold;
  letter-spacing: 0.5px;
}

.nav-link.active {
  color: #00d4ff !important;
}
</style>
