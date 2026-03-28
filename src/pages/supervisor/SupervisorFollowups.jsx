// File: src/pages/supervisor/SupervisorFollowups.jsx

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

export default function SupervisorFollowups() {
  const [followups, setFollowups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchFollowups = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await api.get("/api/v1/followups/all", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setFollowups(res.data);
      } catch (err) {
        console.error("Error loading follow-ups:", err.response?.data || err);
        setError("Failed to load follow-ups");
      } finally {
        setLoading(false);
      }
    };

    fetchFollowups();
  }, []);

  if (loading) return <p>Loading follow-ups…</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div style={{ maxWidth: "900px" }}>
      <h2>Follow-Up Oversight</h2>

      {followups.length === 0 && (
        <p style={{ marginTop: "20px" }}>No follow-ups recorded yet.</p>
      )}

      <ul style={{ listStyle: "none", padding: 0, marginTop: "20px" }}>
        {followups.map((fu) => (
          <li
            key={fu.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "16px",
              marginBottom: "16px",
              background: "#fafafa",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <p><strong>Follow-Up ID:</strong> {fu.id}</p>
              <StatusBadge status={fu.symptoms_status} />
            </div>

            <p><strong>Referral ID:</strong> {fu.referral_id}</p>
            <p><strong>VHT:</strong> {fu.vht_name || "Unknown"}</p>
            <p><strong>Visit Date:</strong> {fu.visit_date}</p>

            <p><strong>Adherence:</strong> {fu.adherence_status}</p>
            <p><strong>Symptoms:</strong> {fu.symptoms_status}</p>
            <p><strong>Notes:</strong> {fu.notes || "—"}</p>

            <button
              onClick={() => navigate(`/supervisor/referrals/${fu.referral_id}`)}
              style={{
                background: "#007bff",
                color: "white",
                padding: "8px 14px",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                marginTop: "10px",
              }}
            >
              View Referral
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function StatusBadge({ status }) {
  let color = "gray";
  let bg = "#e0e0e0";

  if (status === "IMPROVING") {
    color = "green";
    bg = "#e6f4ea";
  } else if (status === "SAME") {
    color = "#555";
    bg = "#f0f0f0";
  } else if (status === "WORSENING") {
    color = "red";
    bg = "#fdecea";
  }

  return (
    <span
      style={{
        padding: "4px 10px",
        borderRadius: "12px",
        background: bg,
        color,
        fontWeight: "bold",
        fontSize: "14px",
      }}
    >
      {status}
    </span>
  );
}
