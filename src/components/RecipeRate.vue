<template>
    <div class="list-group-item">
      <h5>{{ recipe.topic }}</h5>
      <p>{{ recipe.shortDescription }}</p>
      <p><strong>Ingredients:</strong> {{ recipe.ingredients }}</p>
        
      
      <div>
          <h5>Rate this recipe</h5>
          <StarRating v-model="userRating" />
          <button class="btn btn-sm btn-primary mt-2" @click="submitRating" :disabled="submitting">
            {{ submitting ? 'Submitting...' : 'Submit Rating' }}
          </button>
          <div v-if="ratingMsg" class="text-success mt-2">{{ ratingMsg }}</div>
        </div>
        <div class="mt-3">
          <strong>Average Rating:</strong>
          <span v-if="averageRating !== null">{{ averageRating }} / 5</span>
          <span v-else>No ratings yet</span>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { db, auth } from '../firebase/init.js'
import { collection, getDocs, setDoc, doc } from "firebase/firestore";
import StarRating from 'vue3-star-ratings'

const props = defineProps({
  recipe: {
    type: Object,
    required: true
  }
})
const userRating = ref(0)
const submitting = ref(false)
const ratingMsg = ref('')
const averageRating = ref(null)

const fetchAverageRating = async () => {
  const ratingsRef = collection(db, 'Recipes', props.recipe.id, 'ratings')
  const ratingsSnapshot = await getDocs(ratingsRef)
  let total = 0, count = 0
  ratingsSnapshot.forEach(doc => {
    total += doc.data().score
    count++
  })
  averageRating.value = count ? (total / count).toFixed(2) : null

}

const submitRating = async () => {
  submitting.value = true
  ratingMsg.value = ''
  const user = auth.currentUser
  if (!user) {
    ratingMsg.value = 'You must be logged in to submit a rating.'
    submitting.value = false
    return
  }
  // rate once per recipe
  const ratingDoc = doc(db, 'Recipes', props.recipe.id, 'ratings', user.uid)
  await setDoc(ratingDoc, {
    userId: user.uid,
    score: userRating.value,
    timestamp: new Date()
  })
  ratingMsg.value = 'Rating submitted. Thank you!'
  submitting.value = false
  fetchAverageRating()
}

onMounted(() => {
  fetchAverageRating()
})
</script>