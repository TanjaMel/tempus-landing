import { createRouter, createWebHistory } from 'vue-router';

import LandingPage from '/src/pages/LandingPage.vue';
import MainPage from '/src/pages/MainPage'

const routes = [
  { path: '/', component: LandingPage },
  { path: '/', component: MainPage },

];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
