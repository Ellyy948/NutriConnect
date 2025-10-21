<template>
    <section class="recipes-section py-5">
        <div class="container">
            <div class="d-flex justify-content-between align-items-center mb-4">
                <router-link to="/addrecipe" class="btn btn-success fw-bold px-4">
                    + Create Recipe
                </router-link>
            </div>
            <!-- Search Bar -->
            <div class="text-center mb-5">
                <h2 class="fw-bold">Discover Recipes 🍽️</h2>
                <div class="search-bar d-flex justify-content-center mt-3">
                    <input v-model="searchQuery" type="text" class="form-control search-input me-2"
                        placeholder="Search by topic or ingredients..." />
                    <button class="btn btn-primary" @click="handleSearch">Search</button>
                </div>

            </div>

            <!-- Recipe Grid -->
            <div class="row">
                <div v-for="recipe in filteredRecipes" :key="recipe.id" class="col-md-4 col-sm-6 mb-4">
                    <div class="card recipe-card h-100 shadow-sm" @click="goToRecipe(recipe.id)">
                        <img v-if="recipe.imageUrl" :src="recipe.imageUrl" :alt="`Image of ${recipe.topic}`"
                            :title="`Image of ${recipe.topic}`" class="card-img-top recipe-image" />
                        <img v-else src="https://via.placeholder.com/400x200?text=No+Image+Available"
                            alt="Placeholder image: no recipe image available" class="card-img-top" />

                        <div class="card-body">
                            <h5 class="fw-bold">{{ recipe.topic }}</h5>
                            <p class="text-muted">{{ recipe.shortDescription }}</p>

                            <hr />
                            <div class="rating-summary mt-3">
                                <span v-if="recipe.averageRating !== null">
                                    ⭐ {{ recipe.averageRating }} / 5
                                </span>
                                <span v-else class="text-muted">No ratings yet</span>
                            </div>
                            <p><strong>Ingredients:</strong> {{ recipe.ingredients }}</p>


                        </div>
                    </div>
                </div>
            </div>

            <div v-if="filteredRecipes.length === 0" class="text-center text-muted">
                No recipes found.
            </div>
        </div>
    </section>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import { useRouter } from "vue-router";
import { db } from "@/firebase/init.js";
import { collection, getDocs } from "firebase/firestore";

const recipes = ref([]);
const searchQuery = ref("");
const router = useRouter();

const fetchRecipes = async () => {
    try {
        const snapshot = await getDocs(collection(db, "Recipes"));
        const recipeList = [];

        for (const docSnap of snapshot.docs) {
            const data = docSnap.data();

            const ratingsRef = collection(db, "Recipes", docSnap.id, "ratings");
            const ratingsSnap = await getDocs(ratingsRef);

            let total = 0,
                count = 0;
            ratingsSnap.forEach((r) => {
                total += r.data().score;
                count++;
            });

            recipeList.push({
                id: docSnap.id,
                ...data,
                averageRating: count ? (total / count).toFixed(2) : null,
            });
        }

        recipes.value = recipeList;
    } catch (error) {
        console.error("Error loading recipes:", error);
    }
};

const handleSearch = () => {
};

const filteredRecipes = computed(() => {
    if (!searchQuery.value.trim()) return recipes.value;
    const q = searchQuery.value.toLowerCase();
    return recipes.value.filter(
        (r) =>
            r.topic.toLowerCase().includes(q) ||
            r.ingredients.toLowerCase().includes(q) ||
            (r.shortDescription && r.shortDescription.toLowerCase().includes(q))
    );
});

const goToRecipe = (id) => {
    router.push(`/recipelist/${id}`);
};

onMounted(fetchRecipes);
</script>

<style scoped>
.recipes-section {
    background-color: #fff;
}

.search-bar {
    max-width: 500px;
    margin: 0 auto;
}

.search-input {
    width: 70%;
    border-radius: 0.5rem;
    padding: 0.6rem 1rem;
    border: 1px solid #ddd;
}

.recipe-card {
    border-radius: 10px;
    transition: all 0.3s ease;
    cursor: pointer;
}

.recipe-card:hover {
    transform: scale(1.03);
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.15);
}

.recipe-image {
    height: 200px;
    width: 100%;
    object-fit: cover;
}
</style>
