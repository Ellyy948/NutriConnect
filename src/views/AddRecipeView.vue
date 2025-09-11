<template>
    <div class="container mt-5">
        <form @submit.prevent="addRecipe">
            <div class="mb-3">
                <label for="recipeTopic" class="form-label">Recipe Topic</label>
                <input
                    type="text"
                    id="recipeTopic"
                    class="form-control"
                    v-model="recipeTopic"
                    placeholder="Dairy-Free berry delight smoothie"
                    required
                />
            </div>
            <div class="mb-3">
                <label for="shortDescription" class="form-label">Short Description</label>
                <textarea
                    id="shortDescription"
                    class="form-control"
                    rows="3"
                    v-model="shortDescription"
                    placeholder="A quick and easy dairy-free smoothie packed with berries and nutrients."
                ></textarea>
            </div>
            <div class="mb-3">
                <label for="ingredients" class="form-label">Ingredients</label>
                <textarea
                    id="ingredients"
                    class="form-control"
                    rows="3"
                    v-model="ingredients"
                    placeholder="1 cup mixed berries, 1 banana, 1 cup almond milk, 1 tbsp honey"
                ></textarea>
            </div>
            <div class="d-grid gap-2">
                <button type="submit" class="btn btn-primary">
                    Add Recipe
                </button>
            </div>
        </form>
    </div>
</template>

<script>
import { ref } from 'vue'
import { db } from '../firebase/init.js'
import { collection, addDoc } from "firebase/firestore"
import RecipeList from '../components/RecipeList.vue'

export default {
  setup() {
    const recipeTopic = ref('')
    const shortDescription = ref('')
    const ingredients = ref('')

    const addRecipe = async () => {
      try {
        const docRef = await addDoc(collection(db, 'Recipes'), {
          topic: recipeTopic.value,
          shortDescription: shortDescription.value,
          ingredients: ingredients.value
        });
        console.log('Document written with ID: ', docRef.id);
        recipeTopic.value = '';
        shortDescription.value = '';
        ingredients.value = '';
      } catch (e) {
        console.error('Error adding document: ', e);
      }
    };
    return { recipeTopic, shortDescription, ingredients, addRecipe }
},
    components: { RecipeList }
}
</script>