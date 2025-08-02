import { createRouter, createWebHistory } from 'vue-router'
import MainPage from '@/pages/MainPage.vue'
import AboutSection from '@/pages/AboutSection.vue'
import WhyUs from '@/pages/WhyUs.vue'
import ContactForm from '@/pages/ContactForm.vue';
import Team from '@/pages/Team.vue';
import Services from '@/pages/Services.vue';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: MainPage },
    { path: '/about-us', component: AboutSection },
    { path: '/contact', component: ContactForm },
    { path: '/why-us', component: WhyUs },
    { path: '/services', component: Services },
    { path: '/team', component: Team },
  ],
})

export default router
