import axios from "axios";

const rawBaseURL = import.meta.env.VITE_API_BASE_URL || "/api";

const formattedBaseURL =
  rawBaseURL.startsWith("http") && !rawBaseURL.endsWith("/api")
    ? `${rawBaseURL.replace(/\/$/, "")}/api`
    : rawBaseURL;

export const apiClient = axios.create({
  baseURL: formattedBaseURL,
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("rt_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (res) => res,
  (err) => {
    const message =
      err.response?.data?.error?.message ||
      err.message ||
      "Request failed";
    return Promise.reject({
      status: err.response?.status,
      message,
      details: err.response?.data?.error?.details,
      original: err,
    });
  }
);
