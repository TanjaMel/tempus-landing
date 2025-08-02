<template>
  <v-container class="company-info-section pa-0" fluid>
    <div class="content-wrapper">
      <v-divider class="mb-10" />
      <!-- Заголовок блока "Company Information" -->
      <v-row>
        <v-col cols="12">
          <h1 class="section-title">Company Information</h1>
        </v-col>
      </v-row>

      <!-- Раздел History и Culture по горизонтали -->
      <v-row align="center" justify="space-between">
        <v-col cols="12" md="6" class="pa-4">
          <h2 class="subsection-title">History</h2>
          <p class="subsection-text">
            Use this space to talk about your company's history, background, mission, or vision. Talk about your philosophy and how it affected your company's trajectory. Remember to keep it engaging, concise, and inclusive.
          </p>
        </v-col>

        <v-col cols="12" md="6" class="pa-4">
          <h2 class="subsection-title">Culture</h2>
          <p class="subsection-text">
            Talk about your philosophy and how it affected your company's trajectory. Remember to keep it engaging, concise, and inclusive. Use this space to talk about your company's history, background, mission, or vision. Talk about your philosophy and how it affected your company's trajectory.
          </p>
        </v-col>
      </v-row>
      <v-divider class="mt-10" />

    </div>


  </v-container>
</template>

<style scoped>
.company-info-section {
  background-color: #ffffff;
  color: #2c1e4a;

}

.content-wrapper {
  max-width: 1200px;
  margin: 0 auto;
}

.section-title {
  font-family: 'Lastica';
  font-size: 42px;
  font-weight: 300;
  text-transform: uppercase;

  text-align: center ;
  margin-bottom: 60px;
  color: #000000; /* Белый текст, для контраста */

}
.subsection-title {
  font-size: 24px;
  font-weight: 400;
  color: #d73cbe;

  text-transform: uppercase;
  margin-bottom: 10px;
}

.subsection-text {
  font-size: 16px;
  font-weight: 400;
  line-height: 1.5;
}

</style>
