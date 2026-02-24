<template>
  <section class="about">
    <div class="wrap">
      <div class="grid">
        <!-- Video -->
        <div class="media">
          <video class="video" autoplay loop muted playsinline>
            <source src="@/assets/animatio5.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>

        <!-- Text -->
        <div class="copy">
          <h2 class="title">Who we are</h2>

          <p class="text">
            We are Tempus — a team that helps businesses stay one step ahead with smart chatbot solutions.
          </p>

          <p class="text">
            Our mission is to automate communication, speed up processes, and turn every customer interaction into results.
            We build custom solutions that work 24/7, boost sales, improve support, and save valuable resources.
          </p>

          <p class="text">
            Our bots are more than tools — they are digital team members who understand your business and speak your customers’ language.
          </p>

          <p class="highlight"><strong>Tempus — when time works for you.</strong></p>

          <p class="signature">— Team</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about {
  background: #ffffff;
  color: #111827;
}

.wrap {
  max-width: 1200px;
  margin: 0 auto;
  padding: 72px 24px;
}

.grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 40px;
  align-items: center;
}

/* Video */
.media {
  display: flex;
  justify-content: center;
}

.video {
  width: min(420px, 100%);
  border-radius: 14px;
  box-shadow: 0 12px 40px rgba(215, 60, 190, 0.18);
  outline: 1px solid rgba(17, 24, 39, 0.08);
}

/* Text */
.copy {
  max-width: 560px;
}

.title {
  font-family: "Lastica", system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
  font-size: 40px;
  font-weight: 300;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  margin: 0 0 18px;
  color: #000;
}

.text {
  margin: 0 0 14px;
  font-size: 16px;
  line-height: 1.8;
  color: rgba(17, 24, 39, 0.78);
}

.highlight {
  margin: 18px 0 0;
  font-size: 16px;
  line-height: 1.8;
  color: rgba(17, 24, 39, 0.9);
}

.signature {
  margin-top: 14px;
  font-weight: 700;
  color: #d73cbe;
}

/* Responsive */
@media (max-width: 900px) {
  .wrap {
    padding: 56px 16px;
  }

  .grid {
    grid-template-columns: 1fr;
    gap: 28px;
  }

  .copy {
    max-width: 100%;
  }

  .title {
    font-size: 30px;
  }
}
</style>