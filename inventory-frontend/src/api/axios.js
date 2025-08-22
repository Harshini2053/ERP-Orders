import axios from "axios";
import { useStore } from "../store/useStore";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
});

// Add token automatically if available
API.interceptors.request.use(
  (config) => {
    const { token } = useStore.getState();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default API;
