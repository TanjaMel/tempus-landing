
<script setup>
const reasons = [
  {
    title: 'Product Recommendations',
    text: 'Boost sales with smart suggestions based on customer behavior.',
  },
  {
    title: 'AI Chatbots',
    text: 'Support your customers 24/7 with intelligent, helpful chatbots.',
  },
  {
    title: 'Smart Search',
    text: 'Help users find what they need instantly with intelligent search.',
  },
  {
    title: 'Customer Support Automation',
    text: 'Automate support and reduce team load without compromising quality.',
  },
  {
    title: 'Analytics & Reports',
    text: 'Make data-driven decisions with clear and detailed reports.',
  },
  {
    title: 'Multichannel Integration',
    text: 'Stay connected across all platforms—from website to messaging apps.',
  },
  {
    title: 'Personalized Offers',
    text: 'Capture attention with tailored promotions and offers.',
  },
  {
    title: 'Order Tracking',
    text: 'Keep customers informed with real-time order tracking.',
  },

];

</script>

<template>
  <v-container class="why-us-section pa-0" fluid id="why-us">
    <div class="content-wrapper">
      <h2 class="section-title">HOW WE CAN HELP</h2>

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
.content-wrapper {
  max-width: 1200px;
  margin: 0 auto;
  padding-top: 60px;
  padding-bottom: 60px;
}
.why-us-section {
  background-color: #ffffff ;
  color: #2c1e4a;
  padding-top: 60px;
  padding-bottom: 60px;
}


.section-title {
  font-family: 'Lastica';
  font-size: 42px;
  margin-bottom: 60px;
  text-transform: uppercase;
  text-align: center;


  color: #000000; /* Белый текст, для контраста */

}


.reason-card {
  border-radius: 4px;
  padding: 24px;
  margin-bottom: 30px;
  height: 100%;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  cursor: default;
}

.reason-card:hover {
  transform: translateY(-6px);
  box-shadow:
    0 0 8px rgba(255, 255, 255, 0.3),
    0 0 16px rgba(255, 255, 255, 0.2);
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
</style>


