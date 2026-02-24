<script setup>
import '@/assets/styles/main.css' /* или удали, если уже импортируешь стили в main.js */
</script>

<template>
  <div class="app main-bg">
    <router-view />
  </div>
</template>

<style>
.main-bg {
  background-color: #2c1e4a;
  color: #ffffff;
  min-height: 100vh;
}
</style>