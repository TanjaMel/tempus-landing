<script setup>
const scrollTo = (id) => {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }
};
</script>

<template>
  <v-app-bar app flat color="#2c1e4a" class="py-2">
    <v-container class="d-flex justify-space-between align-center">
      <!-- Логотип и название -->
      <div class="d-flex align-center">
        <img src="@/assets/logo.png" alt="Logo" height="40" class="mr-2" />
        <span class="company-name white--text">TEMPUS</span>
      </div>

      <!-- Навигация -->
      <div class="d-flex">
        <v-btn @click="scrollTo('about-us')" variant="plain">
          About Us
        </v-btn>
        <v-btn @click="scrollTo('why-us')" variant="plain">
          Why Us
        </v-btn>
        <v-btn @click="scrollTo('services')" variant="plain">
          Services
        </v-btn>
        <v-btn @click="scrollTo('contact-us')" variant="plain">
          Contact
        </v-btn>
        <v-btn @click="scrollTo('team')" variant="plain">
          Team
        </v-btn>
      </div>
    </v-container>
  </v-app-bar>
</template>


