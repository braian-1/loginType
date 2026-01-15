<script setup lang="ts">
import { ref } from "vue";
import { AuthService } from "@/services/AuthService";
import { useRouter } from "vue-router";

const username = ref("");
const password = ref("");
const loading = ref(false); 
const router = useRouter();

async function handleLogin() {
  if (loading.value) return; // evita doble click

  loading.value = true;
  try {
    const user = await AuthService.login(username.value, password.value);

    if (!user) {
      alert("Usuario o contraseña incorrectos");
      return;
    }

    alert("Bienvenido " + user.name);

    if (user.role === "admin") {
      router.push("/admin");
    } else {
      router.push("/user");
    }
  } finally {
    loading.value = false; 
  }
}
</script>


<template>
  <div class="login-container">
    <h1>Login</h1>

    <input
      v-model="username"
      placeholder="Usuario"
      :disabled="loading"
    />

    <input
      v-model="password"
      type="password"
      placeholder="Contraseña"
      :disabled="loading"
    />

    <button @click="handleLogin" :disabled="loading">
      <span v-if="loading" class="spinner"></span>
      <span v-else>Login</span>
    </button>

    <p v-if="loading" class="loading-text">
      Validando credenciales...
    </p>

    <p>
      ¿No tienes cuenta?
      <router-link to="/register">Regístrate aquí</router-link>
    </p>
  </div>
</template>


<style scoped>
.login-container {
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
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.spinner {
  width: 18px;
  height: 18px;
  border: 3px solid #ddd;
  border-top: 3px solid #333;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

.loading-text {
  text-align: center;
  margin-top: 10px;
  color: #666;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>

