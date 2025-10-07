import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios";

const baseURL = (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? "http://127.0.0.1:3333";


export const api = axios.create({
  baseURL: baseURL.replace(/\/+$/, ""),
  timeout: Number(import.meta.env.VITE_API_TIMEOUT ?? 15000),
  headers: { Accept: "application/json", "Content-Type": "application/json" },
});

api.interceptors.request.use((cfg: InternalAxiosRequestConfig) => {
  const token = localStorage.getItem("auth_token");
  if (token) {
    cfg.headers = cfg.headers ?? {};
    (cfg.headers as Record<string, string>).Authorization = `Bearer ${token}`;
  }
  return cfg;
});

api.interceptors.response.use(
  (res) => res,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("auth_token");
      window.dispatchEvent(new CustomEvent("auth:unauthorized"));
    }
    return Promise.reject(error);
  }
);
