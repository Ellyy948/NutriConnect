<template>
    <div>
        <h2 class="mb-4">Recipe List</h2>
        <div v-if="recipes.length === 0">No recipes found.</div>
        <div v-else class="list-group">
            <RecipeRate v-for="recipe in recipes" :key="recipe.id" :recipe="recipe" />
        </div>
    </div>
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

