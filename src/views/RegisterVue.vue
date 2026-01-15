<template>
  <div class="register-container">
    <h1>Registro</h1>

    <form @submit.prevent="handleRegister">
      <input
        type="text"
        v-model="name"
        placeholder="Nombre"
        required
      />

      <input
        type="email"
        v-model="email"
        placeholder="Correo"
        required
      />

      <input
        type="password"
        v-model="password"
        placeholder="Contraseña"
        required
      />

      <button type="submit" :disabled="loading">
        {{ loading ? 'Registrando...' : 'Registrarse' }}
      </button>
    </form>

    <p v-if="error" class="error">{{ error }}</p>

    <p>
      ¿Ya tienes cuenta?
      <router-link to="/">Inicia sesión</router-link>
    </p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { AuthService } from '@/services/AuthService'


const router = useRouter()

const name = ref('')
const email = ref('')
const password = ref('')
const loading = ref(false)
const error = ref('')

const handleRegister = async () => {
  error.value = ''
  loading.value = true

  const user = await AuthService.register(name.value, email.value, password.value)

  loading.value = false

  if (user) {
    router.push('/login') // o /admin según rol
  } else {
    error.value = 'Error al registrar el usuario'
  }
}
</script>

<style scoped>
.register-container {
  max-width: 400px;
  margin: 100px auto;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 0 10px rgba(0,0,0,.1);
}

input {
  width: 100%;
  padding: .7rem;
  margin-bottom: 1rem;
}

button {
  width: 100%;
  padding: .7rem;
  cursor: pointer;
  border-radius: 15px;
}

p {
  margin-top: 1rem;
  text-align: center;
}

.error {
  color: red;
  margin-top: 1rem;
}
</style>
