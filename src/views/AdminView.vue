<script setup lang="ts">
import { ref, onMounted } from "vue";
import api from "@/services/http";
import type { User } from "@/models/User";

const users = ref<User[]>([]);
const error = ref<string | null>(null);

async function loadUsers() {
  try {
    const response = await api.get("/user"); 
    users.value = response.data;
  } catch (err: any) {
    console.error("Error cargando usuarios:", err);
    error.value = err.response?.data?.message || err.message;
  }
}

onMounted(() => {
  loadUsers();
});
</script>


<template>
  <div class="admin-container">
    <h1>Panel de Administración</h1>

    <p v-if="error" class="error">{{ error }}</p>

    <table v-if="users.length > 0">
      <thead>
        <tr>
          <th>ID</th>
          <th>Nombre</th>
          <th>Email</th>
          <th>Rol</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="user in users" :key="user.id">
          <td>{{ user.id }}</td>
          <td>{{ user.name }}</td>
          <td>{{ user.email }}</td>
          <td>{{ user.role }}</td>
        </tr>
      </tbody>
    </table>

    <p v-else>No hay usuarios registrados.</p>
  </div>
</template>

<style scoped>
.admin-container {
  max-width: 800px;
  margin: 50px auto;
  padding: 2rem;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th, td {
  border: 1px solid #ccc;
  padding: 0.7rem;
  text-align: left;
}

.error {
  color: red;
  margin-bottom: 1rem;
}
</style>
