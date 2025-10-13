<template>
    <section class="recipes-section">
        <div class="container py-5">
            <div class="row d-flex justify-content-center">
                <div class="col-md-10 col-xl-8 text-center">
                    <h3 class="fw-bold mb-4">Recipes & Reviews</h3>
                    <p class="mb-4 pb-2 mb-md-5 pb-md-0">
                        Explore our recipes, leave your ratings, and share your experience.
                    </p>
                </div>
            </div>

            <div class="row text-center">
                <div v-for="recipe in recipes" :key="recipe.id" class="col-md-4 mb-4 mb-md-0">
                    <RecipeRate :recipe="recipe" />
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { db } from '../firebase/init.js'
import { collection, getDocs, query, where } from "firebase/firestore"
import RecipeRate from './RecipeRate.vue'

const recipes = ref([])
const fetchRecipes = async () => {
    try {
        const q = query(collection(db, 'Recipes'))
        const querySnapshot = await getDocs(q)
        const recipeList = []
        querySnapshot.forEach((doc) => {
            recipeList.push({ id: doc.id, ...doc.data() })
        })
        console.log('Fetched recipes:', recipeList)
        recipes.value = recipeList
    } catch (error) {
        console.error('Error fetching recipes:', error)
    }
}
onMounted(() => {
    fetchRecipes()
})
</script>

<style scoped>
.recipes-section {
    color: #000;
    background-color: #f3f2f2;
}
</style>