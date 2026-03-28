// File: src/pages/supervisor/SupervisorPerformance.jsx

import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function SupervisorPerformance() {
  const [vhts, setVHTs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPerformance = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await api.get("/api/v1/supervisor/performance", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setVHTs(res.data);
      } catch (err) {
        console.error("Error loading VHT performance:", err.response?.data || err);
        setError("Failed to load VHT performance data");
      } finally {
        setLoading(false);
      }
    };

    fetchPerformance();
  }, []);

  if (loading) return <p>Loading VHT performance…</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div style={{ maxWidth: "900px" }}>
      <h2>VHT Performance</h2>

      {vhts.length === 0 && (
        <p style={{ marginTop: "20px" }}>No VHT performance data available.</p>
      )}

      <ul style={{ listStyle: "none", padding: 0, marginTop: "20px" }}>
        {vhts.map((vht) => (
          <li
            key={vht.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "16px",
              marginBottom: "16px",
              background: "#fafafa",
            }}
          >
            <h3 style={{ marginTop: 0 }}>{vht.name}</h3>

            <p><strong>Screenings:</strong> {vht.screenings}</p>
            <p><strong>Referrals:</strong> {vht.referrals}</p>
            <p><strong>Approved Referrals:</strong> {vht.approved_referrals}</p>
            <p><strong>Follow-Ups:</strong> {vht.followups}</p>

            <p>
              <strong>Improving Cases:</strong>{" "}
              <span style={{ color: "green", fontWeight: "bold" }}>
                {vht.improving_cases}
              </span>
            </p>

            <p>
              <strong>Worsening Cases:</strong>{" "}
              <span style={{ color: "red", fontWeight: "bold" }}>
                {vht.worsening_cases}
              </span>
            </p>

            <p><strong>Average Risk Score:</strong> {vht.avg_risk_score}</p>

            <p>
              <strong>Last Active:</strong>{" "}
              {vht.last_active
                ? new Date(vht.last_active).toLocaleString()
                : "No activity"}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
