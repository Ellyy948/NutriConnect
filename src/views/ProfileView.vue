<template>
    <div class="container mt-5 pt-4">
        <div class="shadow-sm mx-auto profile-card">
            <div class="card-body text-center p-4">
                <img :src="userPhotoURL || defaultAvatar" alt="User Avatar" class="rounded-circle mb-3" width="100"
                    height="100" />

                <h3 class="mb-2">{{ firstName || 'Guest User' }}</h3>
                <p class="text-muted mb-4">{{ userEmail || 'Not logged in' }}</p>

                <div v-if="userRole" class="badge bg-success mb-3">{{ userRole }}</div>

                <div v-if="isLoggedIn">
                    <button class="btn btn-outline-secondary me-2" @click="goToAppointments">
                        My Appointments
                    </button>
                    <button class="btn btn-danger" @click="handleSignOut">Sign Out</button>
                </div>

                <div v-else>
                    <router-link to="/firelogin" class="btn btn-primary">Login</router-link>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { getAuth, signOut } from "firebase/auth";
import { getFirestore, getDoc, doc } from "firebase/firestore";

const auth = getAuth();
const db = getFirestore();
const router = useRouter();

const isLoggedIn = ref(false);
const firstName = ref("");
const userEmail = ref("");
const userPhotoURL = ref("");
const userRole = ref("");
const defaultAvatar = "https://cdn-icons-png.flaticon.com/512/149/149071.png";

onMounted(() => {
    auth.onAuthStateChanged(async (user) => {
        if (user) {
            isLoggedIn.value = true;
            userEmail.value = user.email || "";
            userPhotoURL.value = user.photoURL || "";

            // Fetch firstName and role from Firestore
            const userDoc = await getDoc(doc(db, "users", user.uid));
            if (userDoc.exists()) {
                const data = userDoc.data();
                firstName.value = data.firstName || "User";
                userRole.value = data.role || "";
            }
        } else {
            isLoggedIn.value = false;
        }
    });
});

const handleSignOut = () => {
    signOut(auth).then(() => router.push("/"));
};

const goToAppointments = () => {
    router.push("/my-bookings");
};
</script>

<style scoped>
.profile-card {
    max-width: 700px;
    border-radius: 1rem;
}

.btn {
    min-width: 130px;
}
</style>
