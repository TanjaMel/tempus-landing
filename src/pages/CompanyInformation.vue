<template>
  <section class="company-info">
    <div class="wrap">
      <div class="rule" />

      <header class="header">
        <h1 class="title">Company Information</h1>
      </header>

      <div class="grid">
        <article class="card">
          <h2 class="card-title">History</h2>
          <p class="text">
            Use this space to talk about your company's history, background, mission, or vision.
            Talk about your philosophy and how it affected your company's trajectory. Keep it engaging,
            concise, and inclusive.
          </p>
        </article>

        <article class="card">
          <h2 class="card-title">Culture</h2>
          <p class="text">
            Talk about your philosophy and how it affected your company's trajectory. Keep it engaging,
            concise, and inclusive. Use this space to talk about your company's history, background, mission,
            or vision and how it shaped the way you work.
          </p>
        </article>
      </div>

      <div class="rule" />
    </div>
  </section>
</template>

<style scoped>
.company-info {
  background: #ffffff;
  color: #111827;
}

.wrap {
  max-width: 1200px;
  margin: 0 auto;
  padding: 72px 24px;
}

.rule {
  height: 1px;
  background: rgba(17, 24, 39, 0.12);
  margin: 0 0 48px;
}

.header {
  text-align: center;
  margin-bottom: 36px;
}

.title {
  font-family: "Lastica", system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
  font-size: 44px;
  font-weight: 300;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  margin: 0;
  color: #000;
}

.grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
}

.card {
  padding: 28px;
  border: 1px solid rgba(17, 24, 39, 0.12);
  border-radius: 18px;
  background: #fff;
  box-shadow: 0 10px 30px rgba(17, 24, 39, 0.06);
}

.card-title {
  margin: 0 0 10px;
  font-size: 22px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #d73cbe;
}

.text {
  margin: 0;
  font-size: 16px;
  line-height: 1.8;
  color: rgba(17, 24, 39, 0.78);
}

/* bottom divider */
.rule:last-of-type {
  margin: 48px 0 0;
}

/* Responsive */
@media (max-width: 900px) {
  .wrap {
    padding: 56px 16px;
  }

  .title {
    font-size: 32px;
  }

  .grid {
    grid-template-columns: 1fr;
  }
}
</style>