const API_BASE = (
  import.meta.env.VITE_API_URL ||
  (import.meta.env.PROD ? "/api" : "http://localhost:5001/api")
).replace(/\/+$/, "");
const API_URL = `${API_BASE}/dashboard`;

export const getDashboardStats = async () => {
  const response = await fetch(API_URL);
  return response.json();
};
