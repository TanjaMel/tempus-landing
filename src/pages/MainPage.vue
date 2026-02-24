<script setup>
import AppHeader from '@/components/AppHeader.vue'
import AboutSection from '@/pages/AboutSection.vue'
import CompanyInformation from '@/pages/CompanyInformation.vue'
import Services from '@/pages/Services.vue'
import ContactForm from '@/pages/ContactForm.vue'
import AppFooter from '@/components/AppFooter.vue'
import WhyUs from '@/pages/WhyUs.vue'
import Team from '@/pages/Team.vue'
</script>

<template>
  <AppHeader />

  <main class="main">
    <section class="hero">
      <div class="wrap">
        <div class="hero-grid">
          <!-- Title -->
          <div class="hero-copy">
            <h1 class="hero-title">24/7 Customer Care. Zero Extra Effort.</h1>
            <p class="hero-subtitle">Your AI Assistant for Better Business.</p>
          </div>

          <!-- Visual -->
          <div class="hero-media">
            <img class="hero-gif" src="@/assets/animatio2.gif" alt="Animated illustration" />
          </div>
        </div>

        <div class="rule" />
      </div>
    </section>

    <AboutSection />
    <CompanyInformation />
    <Services />
    <WhyUs />
    <ContactForm />
    <Team />
  </main>

  <AppFooter />
</template>

<style scoped>
.main {
  background: #ffffff;
  color: #111827;
}

.hero {
  background: #ffffff;
}

.wrap {
  max-width: 1200px;
  margin: 0 auto;
  padding: 88px 24px 40px; /* top space under header */
}

.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  gap: 36px;
  align-items: center;
}

.hero-copy {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.hero-title {
  font-family: "Lastica", system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
  font-size: 44px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.02em;
  margin: 0;
  color: #000000;
}

.hero-subtitle {
  font-size: 18px;
  font-weight: 500;
  margin: 0;
  color: rgba(17, 24, 39, 0.72);
}

.hero-media {
  display: flex;
  justify-content: center;
}

.hero-gif {
  width: min(340px, 100%);
  height: auto;
  border-radius: 14px;
  display: block;
  box-shadow: 0 12px 40px rgba(17, 24, 39, 0.08);
}

.rule {
  height: 1px;
  background: rgba(17, 24, 39, 0.12);
  margin-top: 44px;
}

/* Responsive */
@media (max-width: 900px) {
  .wrap {
    padding: 72px 16px 32px;
  }

  .hero-grid {
    grid-template-columns: 1fr;
    gap: 24px;
  }

  .hero-title {
    font-size: 32px;
  }

  .hero-subtitle {
    font-size: 16px;
  }
}
</style>