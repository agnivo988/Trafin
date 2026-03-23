import { api } from "@/services/api";

export const login = async (email: string, password: string) => {
  const response = await api.post("/auth/login", { email, password });
  return response.data;
};

export const signup = async (payload: { name: string; email: string; password: string }) => {
  const response = await api.post("/auth/signup", payload);
  return response.data;
};
