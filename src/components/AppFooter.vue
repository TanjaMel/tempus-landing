<template>
  <v-footer class="footer-section" padless>
    <v-container class="footer-wrapper" fluid>
      <v-row justify="space-between">
        <!-- Левая колонка -->
        <v-col cols="12" md="3" class="footer-block">
          <div class="d-flex align-center">
            <img src="@/assets/logo.png" alt="Logo" height="40" class="mr-2" />
            <span class="company-name white--text">TEMPUS</span>
          </div>
          <p class="footer-text">Let's automate your success.</p>
        </v-col>

        <!-- Вторая колонка -->
        <v-col cols="12" md="3" class="footer-block">
          <h4 class="footer-subtitle">Navigation</h4>
          <ul class="footer-links">
            <li><a href="#about">About</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </v-col>


        <!-- Третья колонка -->
        <v-col cols="12" md="3" class="footer-block">
          <h4 class="footer-subtitle">Navigation</h4>
          <ul class="footer-links">
            <li><a href="#about">About</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </v-col>




        <!-- Правая колонка -->
        <v-col cols="12" md="3" class="footer-block">
          <h4 class="footer-subtitle">Contact</h4>
          <p class="footer-text">Email: hello@tempus.com</p>
          <p class="footer-text">Phone: +123 456 7890</p>
        </v-col>
      </v-row>

      <v-divider class="my-4" />
      <v-row justify="center">
        <p class="footer-bottom">© {{ new Date().getFullYear() }} Tempus. All rights reserved.</p>
      </v-row>
    </v-container>
  </v-footer>
</template>

<style scoped>
.footer-section {
  background-color: #2c1e4a;
  color: #ffffff;
  padding-top: 40px;
  padding-bottom: 20px;
}

.footer-wrapper {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 16px;
}

.footer-block {
  margin-bottom: 24px;
}

.footer-title {
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 8px;
}

.footer-subtitle {
  color: #d73cbe;
  font-size: 18px;
  font-weight: 500;
  margin-bottom: 8px;
}

.footer-text {
  font-size: 14px;
  line-height: 1.6;
}

.footer-links {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer-links li {
  margin-bottom: 6px;
}

.footer-links a {
  color: #ffffff;
  text-decoration: none;
  transition: color 0.3s;
}

.footer-links a:hover {
  color: #c5bce2;
}

.footer-bottom {
  font-size: 13px;
  color: #b0a9cf;
}
</style>
