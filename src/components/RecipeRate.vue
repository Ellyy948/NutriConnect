<template>
  <div class="recipe-card card h-100 shadow-sm">
    <!-- recipe details -->
    <div class="card-body mt-2">
      <div class="text-center mb-3">
        <h5 class="font-weight-bold">{{ recipe.topic }}</h5>
        <p class="text-muted">{{ recipe.shortDescription }}</p>
      </div>
      <div class="text-start">
        <h6 class="font-weight-bold my-3">Ingredients</h6>
        <p>{{ recipe.ingredients }}</p>

        <!-- rating section (star & review) -->
        <div class="mt-3" v-if="!submitted">
          <h6>Rate this recipe:</h6>
          <StarRating v-model="userRating" />
          <textarea v-model="reviewText" rows="2" class="form-control mt-2"
            placeholder="Write your review..."></textarea>
          <button class="btn btn-sm btn-primary mt-2" @click="submitRating" :disabled="submitting">
            {{ submitting ? "Submitting..." : "Submit" }}
          </button>
          <div v-if="ratingMsg" :class="['mt-2', ratingMsgType === 'success' ? 'text-success' : 'text-danger']">
            {{ ratingMsg }}
          </div>
        </div>

        <!-- display user's rating & review if submitted -->
        <div class="mt-3" v-else>
          <p><strong>Your Rating: </strong>⭐ {{ userRating }} / 5</p>
          <p><strong>Your Review: </strong>{{ reviewText }}</p>
          <button class="btn btn-sm btn-secondary mt-2" @click="editReview">Edit</button>
        </div>

        <!-- avg rating -->
        <div class="mt-3">
          <strong>Average Rating: </strong>
          <span v-if="averageRating !== null">{{ averageRating }} / 5</span>
          <span v-else>No ratings yet</span>
        </div>

        <!-- reviews list -->
        <div class="mt-3">
          <strong>Reviews:</strong>
          <div v-if="reviews.length === 0" class="text-muted">No reviews yet</div>
          <ul v-else class="list-unstyled">
            <li v-for="r in reviews" :key="r.userId" class="review-item">
              <p v-if="r.review">"{{ r.review }}"</p>
              <p v-else>No review text provided.</p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { db, auth } from '../firebase/init.js'
import { collection, getDocs, getDoc, setDoc, doc } from "firebase/firestore";
import StarRating from 'vue3-star-ratings'

const props = defineProps({
  recipe: {
    type: Object,
    required: true
  }
})
const userRating = ref(0)
const submitting = ref(false) // to disable button while submitting
const submitted = ref(false) // to prevent multiple submissions
const ratingMsg = ref('') // thanks/error msg after submitted review
const ratingMsgType = ref('success')
const averageRating = ref(null)
const reviews = ref([])
const reviewText = ref('')

const fetchAverageRating = async () => {
  const ratingsRef = collection(db, 'Recipes', props.recipe.id, 'ratings')
  const ratingsSnapshot = await getDocs(ratingsRef)

  let total = 0, count = 0
  const reviewsList = []

  ratingsSnapshot.forEach(doc => {
    //   total += doc.data().score
    //   count++
    //   if (doc.data().review) {
    //     reviewsList.push({ userId: doc.data().userId, score: doc.data().score, review: doc.data().review })
    //   }
    // })
    const data = doc.data()
    if (data.flagged) {
      reviewsList.push({
        userId: data.userId,
        score: data.score,
        review: "⚠️ Flagged for review."
      })
      return
    }
    total += data.score
    count++
    if (data.review) {
      reviewsList.push({
        userId: data.userId,
        score: data.score,
        review: data.review
      })
    }
  })
  averageRating.value = count ? (total / count).toFixed(2) : null
  reviews.value = reviewsList

  // check if current user has rated
  const user = auth.currentUser
  if (user) {
    const ratingDoc = doc(db, 'Recipes', props.recipe.id, 'ratings', user.uid)
    const userRatingSnap = await getDoc(ratingDoc)
    if (userRatingSnap.exists()) {
      userRating.value = userRatingSnap.data().score
      reviewText.value = userRatingSnap.data().review || ''
      submitted.value = true
    } else {
      submitted.value = false
    }
  }
}

const submitRating = async () => {
  submitting.value = true
  ratingMsg.value = ''
  ratingMsgType.value = 'error'

  // validation - star rating > 0
  if (userRating.value <= 0) {
    ratingMsg.value = 'Please select a star rating before submitting.'
    submitting.value = false
    return
  }

  // validation - at least one word in review
  if (!reviewText.value.trim().match(/\w+/)) {
    ratingMsg.value = 'Please write at least one word in your review.'
    submitting.value = false
    return
  }

  // must be logged in
  const user = auth.currentUser
  if (!user) {
    ratingMsg.value = 'You must be logged in to submit a rating.'
    ratingMsgType.value = 'error'
    submitting.value = false
    return
  }
  try {
    // rate once per recipe
    const ratingDoc = doc(db, 'Recipes', props.recipe.id, 'ratings', user.uid)
    await setDoc(ratingDoc, {
      userId: user.uid,
      score: userRating.value,
      review: reviewText.value,
      timestamp: new Date()
    })
    ratingMsg.value = 'Rating submitted. Thank you!'
    ratingMsgType.value = 'success'
    submitted.value = true
    fetchAverageRating()
  } catch (error) {
    ratingMsg.value = 'Error submitting rating. Please try again.'
    ratingMsgType.value = 'error'
  } finally {
    submitting.value = false
  }
}

// allow user to edit their review
const editReview = () => {
  submitted.value = false
}

onMounted(() => {
  fetchAverageRating()
})
</script>

<style scoped>
.recipe-card {
  border-radius: 12px;
}

.review-item {
  margin-bottom: 0.5rem;
  text-align: left;
}
</style>
