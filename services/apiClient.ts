import axios from "axios";

const BASE_URL = process.env.EXPO_PUBLIC_API_URL || "http://localhost:8080";

let authToken: string | null = null;
let refreshToken: string | null = null;

export const setAuthTokens = (access: string | null, refresh: string | null) => {
  authToken = access;
  refreshToken = refresh;
  if (typeof window !== "undefined" && window.localStorage) {
    if (access) {
      window.localStorage.setItem("maybhojan_access_token", access);
    } else {
      window.localStorage.removeItem("maybhojan_access_token");
    }
    if (refresh) {
      window.localStorage.setItem("maybhojan_refresh_token", refresh);
    } else {
      window.localStorage.removeItem("maybhojan_refresh_token");
    }
  }
};

export const loadStoredTokens = () => {
  if (typeof window !== "undefined" && window.localStorage) {
    authToken = window.localStorage.getItem("maybhojan_access_token");
    refreshToken = window.localStorage.getItem("maybhojan_refresh_token");
  }
  return { authToken, refreshToken };
};

// Initialize tokens from storage on module load
loadStoredTokens();

export const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use((config) => {
  if (authToken && !config.headers.Authorization) {
    config.headers.Authorization = `Bearer ${authToken}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.response?.data?.error ||
      error.message ||
      "An unexpected error occurred.";
    return Promise.reject(new Error(message));
  }
);

export default apiClient;
