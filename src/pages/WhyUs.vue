
<script setup>
const reasons = [
  {
    title: 'TAILORED SOLUTIONS',
    text: 'We don’t believe in one-size-fits-all. Every chatbot we build is fully customized to your business goals, tone, and workflow.',
  },
  {
    title: 'REAL BUSINESS RESULTS',
    text: 'Our bots aren’t just smart — they’re practical. They help businesses generate leads, improve customer service, and reduce operational costs.',
  },
  {
    title: 'END-TO-END SUPPORT',
    text: 'From planning to launch — and beyond. We partner with you through every step, offering guidance, updates, and proactive improvements.',
  },
  {
    title: 'HUMAN-LIKE INTERACTION',
    text: 'Your customers deserve more than robotic replies. Our bots are designed to understand intent and speak in a natural, human way.',
  },
];
</script>

<template>
  <v-container class="why-us-section pa-0" fluid id="why-us">
    <div class="content-wrapper">
      <h2 class="section-title">WHY CHOOSE US?</h2>

      <v-row>
        <v-col cols="12" md="6" lg="3" v-for="(item, index) in reasons" :key="index">
          <div class="reason-card">
            <h3 class="reason-title">{{ item.title }}</h3>
            <p class="reason-text">{{ item.text }}</p>
          </div>
        </v-col>
      </v-row>

      <v-divider class="mt-10" />
    </div>
  </v-container>
</template>


<style scoped>
.why-us-section {
  background-color: #ffffff;
  color: #2c1e4a;
  padding-top: 60px;
  padding-bottom: 60px;
}

.content-wrapper {
  max-width: 1200px;
  margin: 0 auto;
}

.section-title {
  font-family: 'Lastica', sans-serif;
  font-size: 42px;
  font-weight: 300;
  text-transform: uppercase;
  margin-bottom: 60px;

  text-align: center;

  color: #000000; /* Белый текст, для контраста */


}


.reason-card {
  background-color: #ffffff;
  border-radius: 4px;
  padding: 24px;
  margin-bottom: 24px;
  height: 100%;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  cursor: default;
}

.reason-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.15);
}

.reason-title {
  color: #d73cbe;
  font-weight: 600;
  text-transform: uppercase;
  font-size: 16px;
  margin-bottom: 12px;
}

.reason-text {
  color: #000000;
  font-size: 15px;
  line-height: 1.6;
}

.glowing-border {
  border: 2px solid #d73cbe;
  box-shadow:
    0 0 5px #d73cbe,
    0 0 10px #d73cbe,
    0 0 15px #d73cbe,
    0 0 20px #d73cbe;
  transition: box-shadow 0.3s ease;
}

.glowing-border:hover {
  box-shadow:
    0 0 10px #d73cbe,
    0 0 20px #d73cbe,
    0 0 30px #d73cbe;
}
</style>
