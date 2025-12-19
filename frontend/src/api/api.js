import axios from "axios";

const API_URL =
  import.meta.env.VITE_BACKEND_URL || "http://localhost:3001";

const api = axios.create({
  baseURL: `${API_URL}/api`,
  withCredentials: true,
});

// har request ke sath token bhejenge agar present hai
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
