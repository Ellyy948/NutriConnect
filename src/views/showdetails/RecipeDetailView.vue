<template>
    <div class="container py-5">
        <div class="d-flex justify-content-between align-items-center mb-4">
            <button class="btn btn-outline-secondary" @click="goBack">
                ← Back to Recipes
            </button>
            <router-link to="/addrecipe" class="btn btn-success fw-bold">
                + Create Recipe
            </router-link>
        </div>
        <div v-if="recipe" class="card p-4 shadow-sm recipe-detail-card">
            <img v-if="recipe.imageUrl" :src="recipe.imageUrl" alt="Recipe Image" class="img-fluid rounded mb-3"
                style="max-height: 400px; object-fit: cover;" />
            <h2 class="fw-bold mb-3">{{ recipe.topic }}</h2>
            <p class="text-muted mb-3">{{ recipe.shortDescription }}</p>

            <h5 class="fw-bold mt-4">Ingredients</h5>
            <p>{{ recipe.ingredients }}</p>

            <hr class="my-4" />
            <RecipeRate :recipe="recipe" />
        </div>

        <div v-else class="text-center text-muted py-5">
            Loading recipe...
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { db } from "@/firebase/init.js";
import { doc, getDoc } from "firebase/firestore";
import RecipeRate from "@/components/RecipeRate.vue";

const recipe = ref(null);
const route = useRoute();
const router = useRouter();

const goBack = () => {
    router.push("/recipelist");
};

onMounted(async () => {
    const id = route.params.id;
    const docRef = doc(db, "Recipes", id);
    const snap = await getDoc(docRef);
    if (snap.exists()) {
        recipe.value = { id: snap.id, ...snap.data() };
    }
});
</script>

<style scoped>
.recipe-detail-card {
    max-width: 800px;
    margin: 0 auto;
    border-radius: 16px;
}
</style>
