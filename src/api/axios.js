import axios from "axios";

// Create axios instance
const api = axios.create({
  baseURL: "http://localhost:8000",
});

// Attach token automatically if it exists
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("access_token");
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
