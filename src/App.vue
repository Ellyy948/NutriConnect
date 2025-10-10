<script setup lang="ts">
import BHeader from './components/BHeader.vue';

</script>

<template>
  <header>
    <BHeader />
    <div class="navbar-spacer"></div>
  </header>

  <main>
    <router-view></router-view>
  </main>
</template>

<style>
/* Responsive spacer matching navbar height */
.navbar-spacer {
  height: 70px;
  /* default desktop height */
}

@media (max-width: 768px) {
  .navbar-spacer {
    height: 100px;
    /* taller for mobile with expanded navbar */
  }
}
</style>
