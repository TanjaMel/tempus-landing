<script setup>
const team = [
  {
    name: 'Liza',
    role: 'Designer',
    img: new URL('@/assets/liza.jpg', import.meta.url).href,
    phone: '+358 654 321 987',
    email: 'elizaveta@tempus.com',
  },
  {
    name: 'Tanja',
    role: 'Developer',
    img: new URL('@/assets/tanja.jpg', import.meta.url).href,
    phone: '+358 987 654 321',
    email: 'tatyana@tempus.com',
  },
  {
    name: 'Tanja',
    role: 'Developer',
    img: new URL('@/assets/tanja.jpg', import.meta.url).href,
    phone: '+358 987 654 321',
    email: 'tatyana@tempus.com',
  }
 
]
</script>

<template>
  <section class="l-section" id="team">
    <div class="l-wrap">
      <header class="l-header">
        <h2 class="l-title">Meet our team</h2>
        <p class="l-subtitle">People behind Tempus — design, development, and delivery.</p>
      </header>

      <div class="team-grid">
        <article v-for="(m, i) in team" :key="i" class="l-card team-card">
          <div class="avatar-wrap">
            <img class="avatar" :src="m.img" :alt="m.name" />
          </div>

          <h3 class="name">{{ m.name }}</h3>
          <p class="role">{{ m.role }}</p>

          <div class="meta">
            <p class="meta-row"><span class="meta-key">Phone:</span> {{ m.phone }}</p>
            <p class="meta-row"><span class="meta-key">Email:</span> {{ m.email }}</p>
          </div>
        </article>
      </div>

      <div class="l-rule" />
    </div>
  </section>
</template>

<style scoped>
.team-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.team-card {
  text-align: center;
  padding: 26px;
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 320px; 
}

.avatar-wrap {
  width: 120px;
  height: 120px;
  border-radius: 999px;
  border: 4px solid var(--accent);
  background: #fff;
  display: grid;
  place-items: center;
  box-shadow: 0 10px 30px rgba(17, 24, 39, 0.10);
  margin-bottom: 14px;
  overflow: hidden; 
}

.avatar {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.name {
  margin: 6px 0 6px;
  font-family: "Lastica", system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
  font-size: 22px;
  font-weight: 600;
  color: #000;
}

.role {
  margin: 0 0 14px;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--accent);
}

.meta {
  width: 100%;
  max-width: 320px;
  text-align: left;
  margin-top: auto; 
}

.meta-row {
  margin: 8px 0;
  font-size: 15px;
  line-height: 1.6;
  color: rgba(17, 24, 39, 0.78);
}

.meta-key {
  font-weight: 700;
  color: rgba(17, 24, 39, 0.92);
}

/* responsive */
@media (max-width: 1100px) {
  .team-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .team-grid {
    grid-template-columns: 1fr;
  }
}
</style>