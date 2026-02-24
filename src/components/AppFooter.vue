<script setup>
import logo from '@/assets/logo.png'

const year = new Date().getFullYear()

const scrollTo = (id) => {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<template>
  <footer class="footer">
    <div class="wrap">
      <div class="grid">
        <!-- Brand -->
        <div class="block">
          <div class="brand">
            <img :src="logo" alt="Tempus logo" class="logo" />
            <span class="name">TEMPUS</span>
          </div>
          <p class="text">Let’s automate your success.</p>
        </div>

        <!-- Navigation -->
        <div class="block">
          <h4 class="subtitle">Navigation</h4>
          <ul class="links">
            <li><button class="link" type="button" @click="scrollTo('about-us')">About</button></li>
            <li><button class="link" type="button" @click="scrollTo('features')">Features</button></li>
            <li><button class="link" type="button" @click="scrollTo('services')">Services</button></li>
            <li><button class="link" type="button" @click="scrollTo('why-us')">Why us</button></li>
            <li><button class="link" type="button" @click="scrollTo('contact-us')">Contact</button></li>
            <li><button class="link" type="button" @click="scrollTo('team')">Team</button></li>
          </ul>
        </div>

        <!-- Contact -->
        <div class="block">
          <h4 class="subtitle">Contact</h4>
          <p class="text">Email: hello@tempus.com</p>
          <p class="text">Phone: +123 456 7890</p>
        </div>
      </div>

      <div class="rule" />

      <p class="bottom">© {{ year }} Tempus. All rights reserved.</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: #2c1e4a;
  color: #ffffff;
}

.wrap {
  max-width: 1200px;
  margin: 0 auto;
  padding: 44px 24px 22px;
}

.grid {
  display: grid;
  grid-template-columns: 1.2fr 1fr 1fr;
  gap: 28px;
  align-items: start;
}

.block {
  min-width: 0;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.logo {
  height: 40px;
  width: auto;
  display: block;
}

.name {
  font-family: "Lastica", system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
  letter-spacing: 0.10em;
  text-transform: uppercase;
  font-weight: 600;
}

.subtitle {
  color: #d73cbe;
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  margin: 0 0 10px;
}

.text {
  font-size: 14px;
  line-height: 1.7;
  color: rgba(255, 255, 255, 0.78);
  margin: 0 0 8px;
}

.links {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 6px;
}

.link {
  background: transparent;
  border: 0;
  padding: 0;
  text-align: left;
  cursor: pointer;
  color: rgba(255, 255, 255, 0.78);
  font-size: 14px;
  transition: color 0.15s ease;
}

.link:hover {
  color: #ffffff;
}

.rule {
  height: 1px;
  background: rgba(255, 255, 255, 0.12);
  margin: 22px 0 14px;
}

.bottom {
  margin: 0;
  text-align: center;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.60);
}

/* Responsive */
@media (max-width: 900px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
</style>