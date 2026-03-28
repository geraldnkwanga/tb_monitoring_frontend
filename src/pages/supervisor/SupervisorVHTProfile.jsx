// File: src/pages/supervisor/SupervisorVHTProfile.jsx

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../api/axios";

export default function SupervisorVHTProfile() {
  const { id } = useParams();

  const [vht, setVht] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchVHT = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await api.get(`/api/v1/supervisor/vht/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setVht(res.data);
      } catch (err) {
        console.error("Error loading VHT profile:", err.response?.data || err);
        setError("Failed to load VHT profile");
      } finally {
        setLoading(false);
      }
    };

    fetchVHT();
  }, [id]);

  if (loading) return <p>Loading VHT profile…</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!vht) return <p>VHT not found.</p>;

  return (
    <div style={{ maxWidth: "900px" }}>
      <h2>VHT Profile</h2>

      {/* Basic Info */}
      <div
        style={{
          border: "1px solid #ddd",
          borderRadius: "8px",
          padding: "16px",
          background: "#fafafa",
          marginBottom: "20px",
        }}
      >
        <h3 style={{ marginTop: 0 }}>{vht.name}</h3>
        <p><strong>Phone:</strong> {vht.phone}</p>
        <p><strong>Assigned Area:</strong> {vht.area || "—"}</p>
        <p><strong>Last Active:</strong> {vht.last_active ? new Date(vht.last_active).toLocaleString() : "No activity"}</p>
      </div>

      {/* Performance Metrics */}
      <h3>Performance Summary</h3>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "16px",
          marginBottom: "20px",
        }}
      >
        <MetricCard label="Screenings" value={vht.screenings} color="#007bff" />
        <MetricCard label="Referrals" value={vht.referrals} color="#6f42c1" />
        <MetricCard label="Approved Referrals" value={vht.approved_referrals} color="#28a745" />
        <MetricCard label="Follow-Ups" value={vht.followups} color="#20c997" />
        <MetricCard label="Improving Cases" value={vht.improving_cases} color="green" />
        <MetricCard label="Worsening Cases" value={vht.worsening_cases} color="red" />
        <MetricCard label="Avg Risk Score" value={vht.avg_risk_score} color="#fd7e14" />
      </div>

      {/* Recent Screenings */}
      <h3>Recent Screenings</h3>
      {vht.recent_screenings?.length === 0 && <p>No screenings recorded.</p>}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {vht.recent_screenings?.map((s) => (
          <li
            key={s.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "12px",
              marginBottom: "12px",
            }}
          >
            <p><strong>Screening ID:</strong> {s.id}</p>
            <p><strong>Date:</strong> {s.date}</p>
            <p><strong>Risk Score:</strong> {s.risk_score}</p>
            <p><strong>Symptoms:</strong> {s.symptoms_summary}</p>
          </li>
        ))}
      </ul>

      {/* Recent Referrals */}
      <h3 style={{ marginTop: "30px" }}>Recent Referrals</h3>
      {vht.recent_referrals?.length === 0 && <p>No referrals recorded.</p>}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {vht.recent_referrals?.map((r) => (
          <li
            key={r.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "12px",
              marginBottom: "12px",
            }}
          >
            <p><strong>Referral ID:</strong> {r.id}</p>
            <p><strong>Facility:</strong> {r.facility}</p>
            <p><strong>Status:</strong> {r.status}</p>
            <p><strong>Date:</strong> {r.created_at}</p>
          </li>
        ))}
      </ul>

      {/* Recent Follow-Ups */}
      <h3 style={{ marginTop: "30px" }}>Recent Follow-Ups</h3>
      {vht.recent_followups?.length === 0 && <p>No follow-ups recorded.</p>}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {vht.recent_followups?.map((fu) => (
          <li
            key={fu.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "12px",
              marginBottom: "12px",
            }}
          >
            <p><strong>Follow-Up ID:</strong> {fu.id}</p>
            <p><strong>Visit Date:</strong> {fu.visit_date}</p>
            <p><strong>Symptoms:</strong> {fu.symptoms_status}</p>
            <p><strong>Adherence:</strong> {fu.adherence_status}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function MetricCard({ label, value, color }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "16px",
        background: "#fff",
      }}
    >
      <p style={{ margin: 0, fontWeight: "bold" }}>{label}</p>
      <h2 style={{ marginTop: "10px", color }}>{value}</h2>
    </div>
  );
}
