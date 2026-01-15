import api from "./http";
import type { User } from "../models/User";

export class AuthService {
  static async login(name: string, password: string): Promise<User | null> {
    try {
      const response = await api.post("/auth/login", { name, password });

      const user: User = {
        id: response.data.id,
        name: response.data.name,
        email: response.data.email,
        role: response.data.role,
        token: response.data.token // 🔹 token obligatorio
      };

      localStorage.setItem("session", JSON.stringify(user));
      return user;
    } catch (error: any) {
      console.error("Error en el login:", error?.response?.data ?? error.message);
      return null;
    }
  }

  static async register(name: string, email: string, password: string): Promise<User | null> {
    try {
      await api.post("/auth/register", {
        name,
        email,
        password,
        role: "user"
      });

      // 🔹 login automático para obtener token
      return await this.login(name, password);
    } catch (error: any) {
      console.error("Error al registrar:", error?.response?.data ?? error.message);
      return null;
    }
  }

  static getCurrentUser(): User | null {
    const session = localStorage.getItem("session");
    return session ? JSON.parse(session) : null;
  }

  static logout() {
    localStorage.removeItem("session");
  }
}
