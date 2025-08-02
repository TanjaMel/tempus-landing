<script setup>
import AboutSection from '@/pages/AboutSection.vue'
import CompanyInformation from '@/pages/CompanyInformation.vue'
import Services from '@/pages/Services.vue'
import ContactForm from '@/pages/ContactForm.vue'
import AppFooter from '@/components/AppFooter.vue';
import WhyUs from '@/pages/WhyUs.vue';
import Team from '@/pages/Team.vue';
</script>

<template>
  <AppHeader />

  <v-container class="main-container pa-0" fluid>
    <div class="content-wrapper">
      <!-- Заголовок и видео рядом -->
      <v-row align="center" justify="space-between" class="about-row">
        <!-- Текстовая часть (заголовок) -->
        <v-col cols="12" md="6" class="d-flex align-end">
          <div>
            <h1 class="hero-title">
              24/7 Customer Care. Zero Extra Effort.
            </h1>
            <p class="text-subtitle-1 font-weight-medium">
              Your AI Assistant for Better Business.
            </p>
          </div>
        </v-col>

        <!-- Видео часть -->
        <v-col cols="12" md="6" class="d-flex justify-center">
          <img class="scaled-gif" src="@/assets/animatio2.gif" alt="Animated illustration" />
        </v-col>

      </v-row>
      <v-divider class="mt-10" />
    </div>
  </v-container>

  <AboutSection />
  <CompanyInformation />
  <Services />
  <WhyUs />
  <ContactForm />
  <Team />

  <AppFooter />


</template>

<style scoped>

.content-wrapper {
  max-width: 1200px;
  margin: 80px auto;
  padding: 32px 16px;
}

.main-container {
  background-color: #ffffff;
  color: #2c1e4a;


}
.about-row {
  margin-bottom: 60px;
}

.hero-title {
  font-size: 42px;
  font-weight: 700;
  text-transform: uppercase;
  margin-bottom: 1rem;
  font-family: 'Lastica', sans-serif;
}

.text-subtitle-1 {
  font-size: 18px;
  font-weight: 400;
  color: #ffffff; /* Белый текст, для контраста */

}

v-container {
  padding-top: 16px;
  padding-bottom: 32px;
}
h1.hero-title {
  margin-top: 0;
}

v-row {
  margin-bottom: 10px; /* Уменьшаем отступ между строками */
}

.scaled-gif {
  width: 300px;
  height: auto;
  border-radius: 12px;
  display: block;
  margin: 0 auto;
}

</style>
