<script setup>

import './assets/styles/main.css'

</script>


<template>
  <v-app class="main-bg">
    <router-view />
  </v-app>
</template>

<style>
.main-bg {
  background-color: #2c1e4a;
  color: #ffffff;
  min-height: 100vh;
}
</style>
