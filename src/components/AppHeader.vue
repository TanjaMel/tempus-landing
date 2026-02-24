<script setup>
const scrollTo = (id) => {
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
</script>

<template>
  <header class="header">
    <div class="wrap">
      <!-- Logo -->
      <a class="brand" href="#top" @click.prevent="scrollTo('top')">
        <img class="logo" src="@/assets/logo.png" alt="Tempus logo" />
        <span class="company-name">TEMPUS</span>
      </a>

      <!-- Navigation -->
      <nav class="nav">
        <button class="nav-link" type="button" @click="scrollTo('about-us')">About Us</button>
        <button class="nav-link" type="button" @click="scrollTo('why-us')">Why Us</button>
        <button class="nav-link" type="button" @click="scrollTo('services')">Services</button>
        <button class="nav-link" type="button" @click="scrollTo('contact-us')">Contact</button>
        <button class="nav-link" type="button" @click="scrollTo('team')">Team</button>

        <button class="cta l-btn l-btn--glow" type="button" @click="scrollTo('contact-us')">
          Get a demo
        </button>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(44, 30, 74, 0.92); /* #2c1e4a */
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.10);
}

.wrap {
  max-width: 1200px;
  margin: 0 auto;
  padding: 12px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: #fff;
}

.logo {
  height: 40px;
  width: auto;
  display: block;
}

.company-name {
  font-family: "Lastica", system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
  letter-spacing: 0.10em;
  text-transform: uppercase;
  font-weight: 600;
  color: #ffffff;
}

.nav {
  display: flex;
  align-items: center;
  gap: 12px;
}

.nav-link {
  background: transparent;
  border: 0;
  cursor: pointer;
  padding: 8px 10px;
  color: rgba(255, 255, 255, 0.78);
  font-size: 13px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.nav-link:hover {
  color: #ffffff;
}

.cta {
  background: transparent;
  color: #ffffff;
  border-color: rgba(215, 60, 190, 0.95);
  padding: 10px 14px;
}

/* Mobile: hide links, keep CTA */
@media (max-width: 820px) {
  .nav-link {
    display: none;
  }
}
</style>