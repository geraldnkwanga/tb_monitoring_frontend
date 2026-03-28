// File: src/pages/supervisor/SupervisorDashboard.jsx

import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function SupervisorDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem("access_token");

        const res = await api.get("/api/v1/supervisor/dashboard", {
          headers: { Authorization: `Bearer ${token}` },
        });

        const safeStats = {
          screenings: res.data.screenings ?? 0,
          high_risk: res.data.high_risk ?? 0,
          today_screenings: res.data.today_screenings ?? 0,
          referrals: res.data.referrals ?? 0,
          pending_referrals: res.data.pending_referrals ?? 0,
          approved_referrals: res.data.approved_referrals ?? 0,
          followups: res.data.followups ?? 0,
          worsening_cases: res.data.worsening_cases ?? 0,
          overdue_followups: res.data.overdue_followups ?? 0,
          vht_count: res.data.vht_count ?? 0,
          avg_screenings_per_vht: res.data.avg_screenings_per_vht ?? 0,
        };

        setStats(safeStats);
      } catch (err) {
        console.error("Dashboard error:", err.response?.data || err);

        let message = "Failed to load dashboard data";

        if (err.response?.data) {
          const data = err.response.data;

          if (typeof data === "string") {
            message = data;
          } else if (Array.isArray(data.detail)) {
            message = data.detail[0].msg;
          } else if (data.detail) {
            message = data.detail;
          } else {
            message = JSON.stringify(data);
          }
        }

        setError(message);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) return <p>Loading dashboard…</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!stats) return <p>No dashboard data available.</p>;

  return (
    <div>
      <h2>Supervisor Dashboard</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "16px",
          marginTop: "20px",
        }}
      >
        <DashboardCard title="Total Screenings" value={stats.screenings} color="#007bff" />
        <DashboardCard title="High-Risk Screenings" value={stats.high_risk} color="#dc3545" />
        <DashboardCard title="Screenings Today" value={stats.today_screenings} color="#17a2b8" />
        <DashboardCard title="Total Referrals" value={stats.referrals} color="#6f42c1" />
        <DashboardCard title="Pending Approvals" value={stats.pending_referrals} color="#fd7e14" />
        <DashboardCard title="Approved Referrals" value={stats.approved_referrals} color="#28a745" />
        <DashboardCard title="Follow-Ups Completed" value={stats.followups} color="#20c997" />
        <DashboardCard title="Worsening Cases" value={stats.worsening_cases} color="#dc3545" />
        <DashboardCard title="Overdue Follow-Ups" value={stats.overdue_followups} color="#ffc107" />
      </div>

      <h3 style={{ marginTop: "30px" }}>VHT Activity Snapshot</h3>

      <div
        style={{
          border: "1px solid #ddd",
          borderRadius: "8px",
          padding: "16px",
          marginTop: "10px",
          background: "#fafafa",
        }}
      >
        <p><strong>Active VHTs:</strong> {stats.vht_count}</p>
        <p><strong>Average Screenings per VHT:</strong> {stats.avg_screenings_per_vht}</p>
      </div>
    </div>
  );
}

function DashboardCard({ title, value, color }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "16px",
        background: "#fff",
      }}
    >
      <p style={{ margin: 0, fontWeight: "bold" }}>{title}</p>
      <h2 style={{ marginTop: "10px", color }}>{value}</h2>
    </div>
  );
}
