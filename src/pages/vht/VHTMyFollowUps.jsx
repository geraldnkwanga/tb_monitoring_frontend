// File: src/pages/vht/VHTMyFollowUps.jsx
// Purpose: Shows all follow-ups created by the logged-in VHT.

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

export default function VHTMyFollowups() {
  const [followups, setFollowups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchFollowups = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await api.get("/api/v1/followups/my", {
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
    <div style={{ maxWidth: "600px" }}>
      <h2>My Follow-Ups</h2>

      {followups.length === 0 && (
        <p>You have not recorded any follow-ups yet.</p>
      )}

      <ul style={{ listStyle: "none", padding: 0 }}>
        {followups.map((fu) => (
          <li
            key={fu.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "8px",
              padding: "12px",
              marginBottom: "12px",
            }}
          >
            <p><strong>Visit Date:</strong> {fu.visit_date}</p>
            <p><strong>Adherence:</strong> {fu.adherence_status || "—"}</p>
            <p><strong>Symptoms:</strong> {fu.symptoms_status || "—"}</p>
            <p><strong>Notes:</strong> {fu.notes || "—"}</p>

            <button
              onClick={() => navigate(`/vht/referrals/${fu.referral_id}`)}
              style={{
                background: "#007bff",
                color: "white",
                border: "none",
                padding: "6px 12px",
                borderRadius: "4px",
                cursor: "pointer",
                marginTop: "8px",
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
