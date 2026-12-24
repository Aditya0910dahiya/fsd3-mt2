const rawApiUrl = (
  import.meta.env.VITE_API_URL ||
  (import.meta.env.PROD ? "/api" : "http://localhost:5001/api")
).replace(/\/+$/, "");
const normalizedBase =
  rawApiUrl.startsWith("/") || /^https?:\/\//i.test(rawApiUrl)
    ? rawApiUrl
    : `https://${rawApiUrl}`;
const API_BASE = normalizedBase.endsWith("/api")
  ? normalizedBase
  : `${normalizedBase}/api`;
const API_URL = `${API_BASE}/dashboard`;

export const getDashboardStats = async () => {
  const response = await fetch(API_URL);
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(data?.message || `Request failed (${response.status})`);
  }
  return data;
};
