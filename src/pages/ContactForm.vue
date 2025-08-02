<script setup>
import { reactive } from 'vue'
import { useVuelidate } from '@vuelidate/core'
import { email, required } from '@vuelidate/validators'

const initialState = {
  name: '',
  email: '',
  message: '',
  number: '',
  select: null,
  checkbox: null,
}

const state = reactive({
  ...initialState,
})

const rules = {
  name: { required },
  email: { required, email },
  number: { required },
  message: { required },
  checkbox: { required },
}

const v$ = useVuelidate(rules, state)

function clear () {
  v$.value.$reset()

  for (const [key, value] of Object.entries(initialState)) {
    state[key] = value
  }
}
</script>

<template>
  <v-container class="about-section pa-0" fluid id="contact-us">
    <div class="content-wrapper">
      <h2 class="about-title">CONTACT US</h2>
      <v-row align="center" justify="space-between" class="about-row">

        <!-- ОБНОВЛЁННЫЙ БЛОК ФОРМЫ -->
        <v-col cols="12" md="6" class="d-flex justify-center">

            <v-card
              flat
              class="pa-6"
              style="background-color: #ffffff; width: 100%; max-width: 500px; border-radius: 4px;"
            >
              <v-form>
                <v-text-field
                  v-model="state.name"
                  label="Name"
                  variant="outlined"
                  density="comfortable"
                  class="mb-4"
                  required
                />
                <v-text-field
                  v-model="state.email"
                  label="E-mail"
                  variant="outlined"
                  density="comfortable"
                  class="mb-4"
                  required
                />
                <v-text-field
                  v-model="state.number"
                  label="Phone number"
                  variant="outlined"
                  density="comfortable"
                  class="mb-4"
                />
                <v-textarea
                  v-model="state.message"
                  label="Message"
                  variant="outlined"
                  auto-grow
                  rows="3"
                  class="mb-6"
                />
                <div class="d-flex justify-center">
                  <v-btn
                    color="white"
                    class="text-black glowing-border"
                    size="large"
                    elevation="2"
                    style="min-width: 150px;"
                  >
                    Let's be intouch!
                  </v-btn>
                </div>
              </v-form>
            </v-card>
        </v-col>

        <v-col cols="12" md="6" class="d-flex justify-center">
          <img class="scaled-gif" src="@/assets/animatio1.gif" alt="Animated illustration" />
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
  background-color: #2c1e4a;
  color: #ffffff;
  padding-top: 60px;
  padding-bottom: 60px;
  min-height: 700px;

}
.scaled-gif {
  width: 300px;
  height: auto;
  border-radius: 12px;
  display: block;
  margin: 0 auto;
}
.about-title {
  font-family: 'Lastica', sans-serif;
  font-size: 42px;
  font-weight: 300;
  text-transform: uppercase;
  margin-bottom: 60px;
  text-align: center;
  color: #000000; /* Белый текст, для контраста */

}

.about-row {
  margin-bottom: 60px;
}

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
  height: 700px; /* Задаём фиксированную высоту для всей секции */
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
