import { useEffect, useState } from "react";
import { getDashboardStats } from "../services/dashboard.service";

function Dashboard() {
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    resolved: 0,
  });

  const [error, setError] = useState("");

  useEffect(() => {
    getDashboardStats()
      .then((data) => {
        setStats(data);
        setError("");
      })
      .catch((err) => {
        setError(err.message || "Failed to load dashboard statistics.");
      });
  }, []);

  return (
    <div className="page">
      <h1>Campus Facility Dashboard</h1>
      {error && <p className="error-text">{error}</p>}
      <div className="stats-grid">
        <div className="stat-card"><h3>Total</h3><p>{stats.total}</p></div>
        <div className="stat-card"><h3>Pending</h3><p>{stats.pending}</p></div>
        <div className="stat-card"><h3>In Progress</h3><p>{stats.inProgress}</p></div>
        <div className="stat-card"><h3>Resolved</h3><p>{stats.resolved}</p></div>
      </div>
    </div>
  );
}

export default Dashboard;
