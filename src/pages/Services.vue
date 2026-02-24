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
  <section class="why" id="why-us">
    <div class="wrap">
      <header class="header">
        <h2 class="title">How we can help</h2>
      </header>

      <div class="grid">
        <article v-for="(item, index) in reasons" :key="index" class="card">
          <h3 class="card-title">{{ item.title }}</h3>
          <p class="card-text">{{ item.text }}</p>
        </article>
      </div>

      <div class="rule" />
    </div>
  </section>
</template>

<style scoped>
.why {
  background: #ffffff;
  color: #111827;
}

.wrap {
  max-width: 1200px;
  margin: 0 auto;
  padding: 72px 24px;
}

.header {
  text-align: center;
  margin-bottom: 36px;
}

.title {
  font-family: "Lastica", system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
  font-size: 40px;
  font-weight: 300;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  margin: 0;
  color: #000;
}

.grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;
  align-items: stretch;
}

.card {
  border: 1px solid rgba(17, 24, 39, 0.12);
  border-radius: 18px;
  padding: 22px;
  background: #fff;
  box-shadow: 0 10px 30px rgba(17, 24, 39, 0.06);
  transition: transform 180ms ease, box-shadow 180ms ease;
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 16px 44px rgba(17, 24, 39, 0.10);
}

.card-title {
  margin: 0 0 10px;
  color: #d73cbe;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  font-size: 14px;
}

.card-text {
  margin: 0;
  color: rgba(17, 24, 39, 0.78);
  font-size: 15px;
  line-height: 1.7;
}

.rule {
  height: 1px;
  background: rgba(17, 24, 39, 0.12);
  margin-top: 44px;
}

/* Responsive */
@media (max-width: 1100px) {
  .grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .wrap {
    padding: 56px 16px;
  }
  .title {
    font-size: 30px;
  }
  .grid {
    grid-template-columns: 1fr;
  }
}
</style>