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
        <div class="carousel-item active">
          <img src="@/components/images/food_multi.jpg" class="d-block w-100" alt="Carousel Image 1" />
          <div class="container">
            <div class="carousel-caption text-start">
              <h1>Welcome to Our App</h1>
              <p>Discover features and content below.</p>
              <p><a class="btn btn-lg btn-primary" href="#">Sign up today</a></p>
            </div>
          </div>
        </div>
        <div class="carousel-item">
          <img src="@/components/images/family1.jpg" class="d-block w-100" alt="Carousel Image 2" />
          <div class="container">
            <div class="carousel-caption">
              <h1>Another example headline.</h1>
              <p>Explore our community and connect.</p>
              <p><a class="btn btn-lg btn-primary" href="#">Learn more</a></p>
            </div>
          </div>
        </div>
        <div class="carousel-item">
          <img src="@/components/images/book1.jpg" class="d-block w-100" alt="Carousel Image 3" />
          <div class="container">
            <div class="carousel-caption text-end">
              <h1>One more for good measure.</h1>
              <p>Experience innovation and simplicity.</p>
              <p><a class="btn btn-lg btn-primary" href="#">Browse gallery</a></p>
            </div>
          </div>
        </div>
      </div>
      <button class="carousel-control-prev" type="button" data-bs-target="#myCarousel" data-bs-slide="prev">
        <span class="carousel-control-prev-icon" aria-hidden="true"></span>
        <span class="visually-hidden">Previous</span>
      </button>
      <button class="carousel-control-next" type="button" data-bs-target="#myCarousel" data-bs-slide="next">
        <span class="carousel-control-next-icon" aria-hidden="true"></span>
        <span class="visually-hidden">Next</span>
      </button>
    </div>

    <!-- ====== Marketing / Featurettes ====== -->
    <div class="container marketing mt-5">
      <div class="row text-center">
        <!-- Loop through the array of image paths -->
        <div class="col-lg-4" v-for="(img, index) in featureImages" :key="index">
          <img :src="img" alt="Feature image" class="rounded-circle mb-3" width="140" height="140" />
          <h2>Heading {{ index + 1 }}</h2>
          <p>
            Donec sed odio dui. Etiam porta sem malesuada magna mollis euismod.
            Nullam id dolor id nibh ultricies vehicula ut id elit.
          </p>
          <p><a class="btn btn-secondary" href="#" role="button">View details &raquo;</a></p>
        </div>
      </div>

      <hr class="featurette-divider" />

      <div class="row featurette">
        <div class="col-md-7">
          <h2 class="featurette-heading">
            First featurette heading. <span class="text-muted">It'll blow your mind.</span>
          </h2>
          <p class="lead">
            Donec ullamcorper nulla non metus auctor fringilla. Vestibulum id ligula porta felis euismod semper.
          </p>
        </div>
        <div class="col-md-5">
          <img src="@/components/images/recipe1.jpg"
            class="bd-placeholder-img bd-placeholder-img-lg featurette-image img-fluid mx-auto" alt="Feature 1" />
        </div>
      </div>

      <hr class="featurette-divider" />

      <div class="row featurette">
        <div class="col-md-7 order-md-2">
          <h2 class="featurette-heading">
            Oh yeah, it's that good. <span class="text-muted">See for yourself.</span>
          </h2>
          <p class="lead">
            Vestibulum id ligula porta felis euismod semper. Praesent commodo cursus magna, vel scelerisque nisl
            consectetur.
          </p>
        </div>
        <div class="col-md-5 order-md-1">
          <img src="@/components/images/food_fresh.jpg"
            class="bd-placeholder-img bd-placeholder-img-lg featurette-image img-fluid mx-auto" alt="Feature 2" />
        </div>
      </div>

      <hr class="featurette-divider" />

      <footer class="container mt-5 mb-3">
        <p class="float-end"><a href="#">Back to top</a></p>
        <p>&copy; 2025 My Company &middot;
          <a href="#">Privacy</a> &middot;
          <a href="#">Terms</a>
        </p>
      </footer>
    </div>
  </div>
</template>

<script setup>
import feature1 from '@/components/images/event1.jpg';
import feature2 from '@/components/images/event2.jpg';
import feature3 from '@/components/images/event3.jpg';

const featureImages = [feature1, feature2, feature3];
</script>

<style scoped>
.carousel-item img {
  height: 400px;
  object-fit: cover;
}

.featurette-divider {
  margin: 4rem 0;
}
</style>
