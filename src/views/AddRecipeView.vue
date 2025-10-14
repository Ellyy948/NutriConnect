<template>
    <div class="container py-5" style="max-width: 700px;">
        <h2 class="fw-bold mb-4 text-center">+ Create a Recipe</h2>

        <form @submit.prevent="addRecipe" class="card p-4 shadow-sm">
            <div class="mb-3">
                <label class="form-label fw-bold">Recipe Title</label>
                <input v-model="topic" type="text" class="form-control" required />
            </div>

            <div class="mb-3">
                <label class="form-label fw-bold">Short Description</label>
                <textarea v-model="shortDescription" class="form-control" rows="2"></textarea>
            </div>

            <div class="mb-3">
                <label class="form-label fw-bold">Ingredients</label>
                <textarea v-model="ingredients" class="form-control" rows="3"></textarea>
            </div>

            <button type="submit" class="btn btn-success w-100 fw-bold" :disabled="loading">
                {{ loading ? "Saving..." : "Create Recipe" }}
            </button>
        </form>
    </div>
</template>

<script setup>
import { ref } from "vue";
import { db } from "@/firebase/init.js";
import { addDoc, collection } from "firebase/firestore";
import { useRouter } from "vue-router";

const router = useRouter();

const topic = ref("");
const shortDescription = ref("");
const ingredients = ref("");
const loading = ref(false);

const addRecipe = async () => {
    try {
        loading.value = true;
        let imageUrl = "";

        // Add recipe to Firestore
        await addDoc(collection(db, "Recipes"), {
            topic: topic.value,
            shortDescription: shortDescription.value,
            ingredients: ingredients.value,
            imageUrl: imageUrl,
            createdAt: new Date(),
        });

        alert("Recipe created successfully!");
        router.push("/recipelist");
    } catch (error) {
        console.error("Error adding recipe:", error);
    } finally {
        loading.value = false;
    }
};
</script>
