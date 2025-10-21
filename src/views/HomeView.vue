<template>
  <div>
    <!-- ====== Carousel ====== -->
    <div id="myCarousel" class="carousel slide mt-5" data-bs-ride="carousel">
      <div class="carousel-indicators">
        <button type="button" data-bs-target="#myCarousel" data-bs-slide-to="0" class="active" aria-current="true"
          aria-label="Slide 1"></button>
        <button type="button" data-bs-target="#myCarousel" data-bs-slide-to="1" aria-label="Slide 2"></button>
        <button type="button" data-bs-target="#myCarousel" data-bs-slide-to="2" aria-label="Slide 3"></button>
      </div>

      <div class="carousel-inner">
        <!-- Slide 1: Welcome -->
        <div class="carousel-item active">
          <img src="@/components/images/food_multi.jpg" class="d-block w-100"
            alt="Welcome Image - Colorful dishes representing a variety of healthy meals"
            title="Welcome to NutriConnect!" />
          <div class="container">
            <div class="carousel-caption text-start">
              <h1>Welcome to NutriConnect</h1>
              <p>Join our community to explore healthy recipes, upcoming events, and personalized nutrition insights.
              </p>
              <p>
                <RouterLink class="btn btn-lg btn-primary" to="/fireregister">Sign up today</RouterLink>
              </p>
            </div>
          </div>
        </div>

        <!-- Slide 2: Events -->
        <div class="carousel-item">
          <img src="@/components/images/family1.jpg" class="d-block w-100"
            alt="Event Image - Family attending a health and wellness community event"
            title="Discover Inspiring Events" />
          <div class="container">
            <div class="carousel-caption">
              <h1>Discover Inspiring Events</h1>
              <p>Find exciting workshops, seminars, and community gatherings focused on wellness and healthy living.</p>
              <p>
                <RouterLink class="btn btn-lg btn-primary" to="/events">Learn more</RouterLink>
              </p>
            </div>
          </div>
        </div>

        <!-- Slide 3: Recipes -->
        <div class="carousel-item">
          <img src="@/components/images/book1.jpg" class="d-block w-100"
            alt="Recipe Image - Recipe book open with fresh ingredients around it" title="Explore Delicious Recipes" />
          <div class="container">
            <div class="carousel-caption text-end">
              <h1>Explore Delicious Recipes</h1>
              <p>Browse and share your favorite healthy recipes created by our community.</p>
              <p>
                <RouterLink class="btn btn-lg btn-primary" to="/recipelist">Browse Recipes</RouterLink>
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Carousel controls -->
      <button class="carousel-control-prev" type="button" data-bs-target="#myCarousel" data-bs-slide="prev"
        aria-label="Previous slide">
        <span class="carousel-control-prev-icon" aria-hidden="true"></span>
        <span class="visually-hidden">Previous</span>
      </button>
      <button class="carousel-control-next" type="button" data-bs-target="#myCarousel" data-bs-slide="next"
        aria-label="Next slide">
        <span class="carousel-control-next-icon" aria-hidden="true"></span>
        <span class="visually-hidden">Next</span>
      </button>
    </div>

    <!-- ====== Marketing / Featurettes ====== -->
    <div class="container marketing mt-5">
      <div class="row text-center">
        <!-- Feature 1: Events -->
        <div class="col-lg-4">
          <img :src="feature1" alt="Go to Events List" class="rounded-circle mb-3 feature-image"
            title="Explore Exciting Events" />
          <h2>Explore Exciting Events</h2>
          <p>Join a variety of upcoming health-related events and community workshops happening near you.</p>
          <p>
            <RouterLink class="btn btn-secondary" to="/events">View details &raquo;</RouterLink>
          </p>
        </div>

        <!-- Feature 2: Recipes -->
        <div class="col-lg-4">
          <img :src="feature2" alt="Go to Recipes List" class="rounded-circle mb-3 feature-image"
            title="Healthy Recipes" />
          <h2>Healthy Recipes</h2>
          <p>Discover nutritious recipes or share your own to inspire others in the NutriConnect community.</p>
          <p>
            <RouterLink class="btn btn-secondary" to="/recipelist">View details &raquo;</RouterLink>
          </p>
        </div>

        <!-- Feature 3: Event Booking -->
        <div class="col-lg-4">
          <img :src="feature3" alt="User booking a health event online" class="rounded-circle mb-3 feature-image"
            title="Book Your Spot" />
          <h2>Book Your Spot</h2>
          <p>Reserve your seat easily for upcoming health and nutrition events with just one click.</p>
          <p>
            <RouterLink class="btn btn-secondary" to="/events">View details &raquo;</RouterLink>
          </p>
        </div>
      </div>

      <hr class="featurette-divider" />

      <!-- Recipe Featurette -->
      <div class="row featurette">
        <div class="col-md-7">
          <h2 class="featurette-heading">
            Share and Explore Recipes
            <span class="text-muted">Be part of the community.</span>
          </h2>
          <p class="lead">
            Browse a wide range of community-shared recipes or upload your own creations.
            Whether you're learning to cook or sharing your expertise, NutriConnect helps you
            exchange healthy ideas effortlessly.
          </p>
        </div>
        <div class="col-md-5">
          <img src="@/components/images/recipe1.jpg"
            class="bd-placeholder-img bd-placeholder-img-lg featurette-image img-fluid mx-auto" alt="Recipe Feature"
            title="Sharing healthy recipes online" />
        </div>
      </div>

      <hr class="featurette-divider" />

      <!-- Health Info Featurette -->
      <div class="row featurette">
        <div class="col-md-7 order-md-2">
          <h2 class="featurette-heading">
            Learn About Healthy Living
            <span class="text-muted">Stay informed and inspired.</span>
          </h2>
          <p class="lead">
            Access reliable health and nutrition information within our app.
            Empower yourself with the knowledge to make better lifestyle choices.
          </p>
        </div>
        <div class="col-md-5 order-md-1">
          <img src="@/components/images/food_fresh.jpg"
            class="bd-placeholder-img bd-placeholder-img-lg featurette-image img-fluid mx-auto"
            alt="Health Info Feature" title="Health Info Feature" />
        </div>
      </div>

      <hr class="featurette-divider" />

      <footer class="container mt-5 mb-3">
        <p class="float-end"><a href="#">Back to top</a></p>
        <p>&copy; 2025 NutriConnect &middot;
          <a href="#">Privacy</a> &middot;
          <a href="#">Terms</a>
        </p>
      </footer>
    </div>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import feature1 from '@/components/images/event1.jpg'
import feature2 from '@/components/images/event2.jpg'
import feature3 from '@/components/images/event3.jpg'
</script>

<style scoped>
.carousel-item img {
  height: 400px;
  object-fit: cover;
}

.featurette-divider {
  margin: 4rem 0;
}

.feature-image {
  width: 140px;
  height: 140px;
}
</style>
