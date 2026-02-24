<script setup>
const reasons = [
  { title: 'Product Recommendations', text: 'Boost sales with smart suggestions based on customer behavior.' },
  { title: 'AI Chatbots', text: 'Support your customers 24/7 with intelligent, helpful chatbots.' },
  { title: 'Smart Search', text: 'Help users find what they need instantly with intelligent search.' },
  { title: 'Customer Support Automation', text: 'Automate support and reduce team load without compromising quality.' },
  { title: 'Analytics & Reports', text: 'Make data-driven decisions with clear and detailed reports.' },
  { title: 'Multichannel Integration', text: 'Stay connected across all platforms—from website to messaging apps.' },
  { title: 'Personalized Offers', text: 'Capture attention with tailored promotions and offers.' },
  { title: 'Order Tracking', text: 'Keep customers informed with real-time order tracking.' },
]
</script>

<template>
  <section class="l-section" id="features">
    <div class="l-wrap">
      <header class="l-header">
        <h2 class="l-title">How we can help</h2>
        <p class="l-subtitle">
          Practical features that automate communication and turn interactions into results.
        </p>
      </header>

      <div class="l-grid-4">
        <article v-for="(item, i) in reasons" :key="i" class="l-card">
          <h3 class="l-card-title">{{ item.title }}</h3>
          <p class="l-text">{{ item.text }}</p>
        </article>
      </div>

      <div class="l-rule" />
    </div>
  </section>
</template>

<style scoped>

</style>