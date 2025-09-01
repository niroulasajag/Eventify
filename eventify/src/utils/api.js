import axios from "axios";
import { useNavigate } from "react-router-dom";
const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api/v1", // adjust if different
});

// Add Authorization header if token exists
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
  
    if (token) {
      config.headers.Authorization = `Token ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
