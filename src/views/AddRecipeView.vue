<template>
    <div class="container mt-5">
        <h1 class="text-center">Add Recipe</h1>
        <form @submit.prevent="addRecipe" class="d-flex flex-column align-items-center">
            <div>
                <label for="isbn">ISBN:</label>
                <input type="text" id="isbn" v-model="isbn" required />
            </div>
            <div>
                <label for="name">Name:</label>
                <input type="text" id="name" v-model="name" required />
            </div>
            <button type="submit">Add Recipe</button>
        </form>
        <RecipeList />
    </div>
</template>

<script>
import { ref } from 'vue'
import { db } from '../firebase/init.js'
import { collection, addDoc } from "firebase/firestore";
import RecipeList from '../components/RecipeList.vue'

export default {
  setup() {
    const isbn = ref('')
    const name = ref('')

    const addRecipe = async () => {
      try {
        const isbnNumber = Number(isbn.value);
        if (isNaN(isbnNumber)) {
            alert('ISBN must be a valid number');
            return;
        }
        await addDoc(collection(db, "Recipes"), {
          isbn: isbnNumber,
          name: name.value
        });
        isbn.value = '';
        name.value = '';
        alert('Recipe added successfully!');
        } catch (error) {
            console.error('Error adding Recipe: ', error);
        }
    };
    return { isbn, name, addRecipe };
},
    components: { RecipeList }
}
</script>