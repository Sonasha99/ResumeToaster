import axios from "axios";

const rawBaseURL = import.meta.env.VITE_API_BASE_URL || "/api";

// Auto-format baseURL so whether VITE_API_BASE_URL is 'https://xxx.onrender.com' or 'https://xxx.onrender.com/api', it always resolves to '/api'
const formattedBaseURL =
  rawBaseURL.startsWith("http") && !rawBaseURL.endsWith("/api")
    ? `${rawBaseURL.replace(/\/$/, "")}/api`
    : rawBaseURL;

export const apiClient = axios.create({
  baseURL: formattedBaseURL,
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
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
