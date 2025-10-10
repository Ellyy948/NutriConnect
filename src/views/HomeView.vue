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
          <Carousel1 />
          <div class="container">
            <div class="carousel-caption text-start">
              <h1>Welcome to Our App</h1>
              <p>Discover features and content below.</p>
              <p><a class="btn btn-lg btn-primary" href="#">Sign up today</a></p>
            </div>
          </div>
        </div>
        <div class="carousel-item">
          <Carousel2 />
          <div class="container">
            <div class="carousel-caption">
              <h1>Another example headline.</h1>
              <p>Explore our community and connect.</p>
              <p><a class="btn btn-lg btn-primary" href="#">Learn more</a></p>
            </div>
          </div>
        </div>
        <div class="carousel-item">
          <Carousel3 />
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
        <div class="col-lg-4" v-for="n in 3" :key="n">
          <component :is="featureImages[n - 1]" />
          <h2>Heading {{ n }}</h2>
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
          <Feature1 />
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
          <Feature2 />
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
import Carousel1 from '@/components/images/carousel1.vue';
import Carousel2 from '@/components/images/carousel2.vue';
import Carousel3 from '@/components/images/carousel3.vue';
import Feature1 from '@/components/images/feature1.vue';
import Feature2 from '@/components/images/feature2.vue';
import Feature3 from '@/components/images/feature3.vue';

const featureImages = [Feature3, Feature3, Feature3];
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
