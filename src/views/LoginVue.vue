<script setup lang="ts">
import { ref } from "vue";
import { AuthService } from "@/services/AuthService";
import { useRouter } from "vue-router";

const username = ref("");
const password = ref("");
const router = useRouter();

async function handleLogin() {
  const user = await AuthService.login(username.value, password.value);

  if (!user) {
    alert("Usuario o contraseña incorrectos");
    return;
  }

  alert("Bienvenido " + user.name);

  // 🔹 Redirección según rol
  if (user.role === "admin") {
    router.push("/admin");
  } else {
    router.push("/user");
  }
}
</script>

<template>
  <div class="login-container">
    <h1>Login</h1>
    <input v-model="username" placeholder="Usuario" />
    <input v-model="password" type="password" placeholder="Contraseña" />
    <button @click="handleLogin">Login</button>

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
}
p {
  margin-top: 1rem;
  text-align: center;
}
</style>
