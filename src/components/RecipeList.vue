<template>
    <div>
        <h1>Recipe with ISBN > 1000</h1>
        <ul>
            <li v-for="Recipe in Recipes" :key="Recipe.id">
                {{ Recipe.name }} - ISBN: {{ Recipe.isbn }}
            </li>
        </ul>
    </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { db } from '../firebase/init.js'
import { collection, getDocs, query, where } from "firebase/firestore";

export default {
  setup() {
    const Recipes = ref([])

    const fetchRecipes = async () => {
      try {
        const q = query(collection(db, 'Recipes'), where('isbn', '>', 1000));
        const querySnapshot = await getDocs(q);
        const RecipeArray = [];
        querySnapshot.forEach((doc) => {
            RecipeArray.push({ id: doc.id, ...doc.data() });
        });
        console.log('Fetched Recipes: ', RecipeArray);
        Recipes.value = RecipeArray;
        } catch (error) {
        console.error('Error fetching Recipes: ', error);
    }
    };

    onMounted(() => {
      fetchRecipes()
    })
    return { Recipes }
    } 
}

</script>