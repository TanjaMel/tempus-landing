<script setup>
import { reactive, computed } from 'vue'
import { useVuelidate } from '@vuelidate/core'
import { email, required } from '@vuelidate/validators'

const initialState = {
  name: '',
  email: '',
  message: '',
  number: '',
  checkbox: false,
}

const state = reactive({ ...initialState })

const rules = computed(() => ({
  name: { required },
  email: { required, email },
  number: { required },
  message: { required },
  checkbox: { required },
}))

const v$ = useVuelidate(rules, state)

function clear() {
  v$.value.$reset()
  Object.assign(state, initialState)
}

async function submit() {
  const ok = await v$.value.$validate()
  if (!ok) return

  // TODO: здесь будет отправка на email/API
  console.log('Submit payload:', { ...state })

  clear()
}
</script>

<template>
  <section class="contact" id="contact-us">
    <div class="wrap">
      <header class="header">
        <h2 class="title">Contact us</h2>
      </header>

      <div class="grid">
        <!-- Form -->
        <div class="card">
          <form class="form" @submit.prevent="submit" novalidate>
            <div class="field">
              <label class="label" for="name">Name</label>
              <input
                id="name"
                v-model.trim="state.name"
                class="input"
                type="text"
                autocomplete="name"
                :aria-invalid="v$.name.$error ? 'true' : 'false'"
              />
              <p v-if="v$.name.$error" class="error">Name is required.</p>
            </div>

            <div class="field">
              <label class="label" for="email">E-mail</label>
              <input
                id="email"
                v-model.trim="state.email"
                class="input"
                type="email"
                autocomplete="email"
                :aria-invalid="v$.email.$error ? 'true' : 'false'"
              />
              <p v-if="v$.email.$error" class="error">
                Please enter a valid email.
              </p>
            </div>

            <div class="field">
              <label class="label" for="number">Phone number</label>
              <input
                id="number"
                v-model.trim="state.number"
                class="input"
                type="tel"
                autocomplete="tel"
                :aria-invalid="v$.number.$error ? 'true' : 'false'"
              />
              <p v-if="v$.number.$error" class="error">Phone number is required.</p>
            </div>

            <div class="field">
              <label class="label" for="message">Message</label>
              <textarea
                id="message"
                v-model.trim="state.message"
                class="textarea"
                rows="4"
                :aria-invalid="v$.message.$error ? 'true' : 'false'"
              />
              <p v-if="v$.message.$error" class="error">Message is required.</p>
            </div>

            <label class="check">
              <input v-model="state.checkbox" type="checkbox" class="check-box" />
              <span class="check-text">I agree to be contacted about my request.</span>
            </label>
            <p v-if="v$.checkbox.$error" class="error">Please confirm.</p>

            <div class="actions">
              <button type="submit" class="btn glowing-border">
                Let’s be in touch!
              </button>

              <button type="button" class="btn ghost" @click="clear">
                Clear
              </button>
            </div>
          </form>
        </div>

        <!-- Image -->
        <div class="media">
          <img class="gif" src="@/assets/animatio1.gif" alt="Animated illustration" />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact {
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
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  gap: 32px;
  align-items: center;
}

/* Card / Form */
.card {
  border: 1px solid rgba(17, 24, 39, 0.12);
  border-radius: 18px;
  background: #ffffff;
  box-shadow: 0 10px 30px rgba(17, 24, 39, 0.06);
  padding: 28px;
}

.field {
  margin-bottom: 14px;
}

.label {
  display: block;
  font-size: 13px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(17, 24, 39, 0.65);
  margin-bottom: 6px;
}

.input,
.textarea {
  width: 100%;
  border-radius: 12px;
  border: 1px solid rgba(17, 24, 39, 0.18);
  padding: 12px 12px;
  font-size: 16px;
  outline: none;
  transition: border-color 160ms ease, box-shadow 160ms ease;
}

.input:focus,
.textarea:focus {
  border-color: rgba(215, 60, 190, 0.55);
  box-shadow: 0 0 0 4px rgba(215, 60, 190, 0.12);
}

.textarea {
  resize: vertical;
}

.error {
  margin: 6px 0 0;
  font-size: 13px;
  color: #b42318;
}

.check {
  display: flex;
  gap: 10px;
  align-items: center;
  margin: 14px 0 6px;
}

.check-box {
  width: 18px;
  height: 18px;
  accent-color: #d73cbe;
}

.check-text {
  font-size: 14px;
  color: rgba(17, 24, 39, 0.75);
}

/* Buttons */
.actions {
  display: flex;
  gap: 12px;
  margin-top: 18px;
  flex-wrap: wrap;
}

.btn {
  border-radius: 12px;
  padding: 12px 18px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  border: 1px solid rgba(17, 24, 39, 0.14);
  background: #ffffff;
  color: #111827;
}

.btn.ghost {
  background: transparent;
}

.glowing-border {
  border: 2px solid #d73cbe;
  box-shadow:
    0 0 5px rgba(215, 60, 190, 0.55),
    0 0 10px rgba(215, 60, 190, 0.35),
    0 0 15px rgba(215, 60, 190, 0.25);
  transition: box-shadow 0.2s ease, transform 0.2s ease;
}

.glowing-border:hover {
  transform: translateY(-1px);
  box-shadow:
    0 0 10px rgba(215, 60, 190, 0.6),
    0 0 20px rgba(215, 60, 190, 0.35),
    0 0 30px rgba(215, 60, 190, 0.25);
}

/* Media */
.media {
  display: flex;
  justify-content: center;
}

.gif {
  width: min(340px, 100%);
  height: auto;
  border-radius: 14px;
  display: block;
  box-shadow: 0 12px 40px rgba(17, 24, 39, 0.08);
}

/* Responsive */
@media (max-width: 900px) {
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