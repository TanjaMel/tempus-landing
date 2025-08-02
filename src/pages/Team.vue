<template>
  <v-container id="team" class="team-section" fluid>
    <div class="content-wrapper">
      <h2 class="section-title">Meet Our Team</h2>

      <v-row>
        <!-- Роман -->
        <v-col cols="12" md="4" class="text-center">
          <v-img
            src="@/assets/roma.jpg"
            alt="Роман"
            class="team-member-avatar-large"
          ></v-img>
          <v-card class="team-member-card">
            <v-card-title class="justify-center">
              <span class="team-member-name">Roman</span>
            </v-card-title>
            <v-card-subtitle class="text-center">Developer</v-card-subtitle>
            <v-card-text>
              <p><strong>Phone:</strong> +358 123 456 789</p>
              <p><strong>Email:</strong> roman@tempus.com</p>
            </v-card-text>
          </v-card>
        </v-col>

        <!-- Татьяна -->
        <v-col cols="12" md="4" class="text-center">
          <v-img
            src="@/assets/tanja.jpg"
            alt="Татьяна"
            class="team-member-avatar-large"
          ></v-img>
          <v-card class="team-member-card">
            <v-card-title class="justify-center">
              <span class="team-member-name">Tanja</span>
            </v-card-title>
            <v-card-subtitle class="text-center">Project Manager</v-card-subtitle>
            <v-card-text>
              <p><strong>Phone:</strong> +358 987 654 321</p>
              <p><strong>Email:</strong> tatyana@tempus.com</p>
            </v-card-text>
          </v-card>
        </v-col>

        <!-- Елизавета -->
        <v-col cols="12" md="4" class="text-center">
          <v-img
            src="@/assets/liza.jpg"
            alt="Елизавета"
            class="team-member-avatar-large"
          ></v-img>
          <v-card class="team-member-card">
            <v-card-title class="justify-center">
              <span class="team-member-name">Liza</span>
            </v-card-title>
            <v-card-subtitle class="text-center">Designer</v-card-subtitle>
            <v-card-text>
              <p><strong>Phone:</strong> +358 654 321 987</p>
              <p><strong>Email:</strong> elizaveta@tempus.com</p>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
    </div>

    <v-divider class="mt-10" />
  </v-container>
</template>


<style scoped>

.content-wrapper {
  max-width: 1200px;
  margin: 0 auto;
  padding: 32px 16px;
}
.team-section {
  background-color: #ffffff;
  color: #2c1e4a;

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
.team-member-avatar-large {
  width: 140px;
  height: 140px;
  border-radius: 50%;
  border: 4px solid #d73cbe;
  margin-bottom: -70px;
  z-index: 1;
  position: relative;
  background-color: #fff;
  object-fit: cover;
}
.team-member-card {
  background-color: #ffffff;
  color: #000000;
  border-radius: 4px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  padding: 32px 16px 16px;
  transition: transform 0.3s ease;
  margin-top: -40px;
}

.team-member-card:hover {
  transform: scale(1.05);
}

.team-member-name {
  font-family: 'Lastica', sans-serif;
  font-size: 24px;
  font-weight: 600;
  margin-left: 12px;
}

.team-member-card v-card-subtitle {

  color: #d73cbe;
  font-weight: 500;
}

.team-member-card p {
  margin: 8px 0;
}

.team-member-avatar {
  border-radius: 50%; /* Круглая форма */
  border: 2px solid #d73cbe; /* Рамка вокруг фотографии */
}
</style>
