<template>
  <v-container class="about-section pa-0" fluid id="about-us">
    <div class="content-wrapper">
      <v-row align="center" justify="space-between" class="about-row">

        <!-- Видео слева -->
        <v-col cols="12" md="6" class="d-flex justify-center">
          <video
            class="scaled-video"
            autoplay
            loop
            muted
            playsinline
          >
            <source src="@/assets/animatio5.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </v-col>
        <!-- Текст справа -->
        <v-col cols="12" md="6">
          <h2 class="about-title">WHO WE ARE</h2>
          <p class="about-text">
            We are Tempus — a team that helps businesses stay one step ahead with smart chatbot solutions.
            <br /><br />
            Our mission is to automate communication, speed up processes, and turn every customer interaction into results.
            We build custom solutions that work 24/7, boost sales, improve support, and save valuable resources.
            <br /><br />
            Our bots are more than tools — they are digital team members who understand your business and speak your customers’ language.
            <br /><br />
            <strong>Tempus — when time works for you.</strong>
          </p>
          <p class="about-signature">— Team</p>
        </v-col>
      </v-row>
    </div>
  </v-container>



</template>

<style scoped>
.content-wrapper {
  max-width: 1200px;
  margin: 0 auto;
  padding: 32px 16px;
}

.about-section {
  background-color: #ffffff;
  color: #2c1e4a;
  padding-top: 60px;
  padding-bottom: 60px;
  margin: 0 auto;
  height: 600px; /* Задаём фиксированную высоту для всей секции */
}

.about-title {
  font-family: 'Lastica', sans-serif;
  font-size: 42px;
  font-weight: 300;
  text-transform: uppercase;

  margin-bottom: 60px;
  color: #000000; /* Белый текст, для контраста */


}

.about-text {
  text-transform: capitalize;
  font-size: 16px;
  line-height: 1.6;

}

.about-signature {
  text-transform: capitalize;
  margin-top: 20px;
  font-weight: bold;
  font-size: 16px;
  color: #d73cbe;
}

.scaled-video {
  max-width: 250px;
  width: 100%;
  border-radius: 4px;
  box-shadow: 0 0 20px 5px rgba(215, 60, 190, 0.6); /* пример с розовой подсветкой */
}
</style>
