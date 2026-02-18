// Axios instance for API calls
// Centralized API configuration for easy expansion and maintainability

import axios from "axios";

/**
 * Backend URL configuration
 * Using environment variable with fallback to localhost
 * This allows easy switching between dev and production
 */
const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

/**
 * Create an axios instance
 * - baseURL points to the backend API
 * - JSON requests are default
 * - Can add interceptors here in the future (e.g., JWT auth)
 */
const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Optional: Add request interceptor to attach JWT token automatically
 * This ensures all protected endpoints send the token
 */
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;