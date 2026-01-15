import { createRouter, createWebHistory } from "vue-router";
import AdminView from "@/views/AdminView.vue";
import UserView from "@/views/UserView.vue";
import LoginVue from "@/views/LoginVue.vue";
import RegisterView from "@/views/RegisterVue.vue";

const routes = [
  { path: "/", redirect: "/login" },
  { path: "/login", component: LoginVue },
  { path: "/register", component: RegisterView },
  { path: "/admin", component: AdminView },
  { path: "/user", component: UserView }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router; 
