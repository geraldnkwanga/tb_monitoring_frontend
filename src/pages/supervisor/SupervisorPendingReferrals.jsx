// File: src/pages/supervisor/SupervisorPendingReferrals.jsx

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

export default function SupervisorPendingReferrals() {
  const [referrals, setReferrals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPending = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await api.get("/api/v1/referrals", {
          headers: { Authorization: `Bearer ${token}` },
        });

        // Filter only pending referrals
        const pending = res.data.filter((r) => r.status === "PENDING");
        setReferrals(pending);
      } catch (err) {
        console.error("Error loading pending referrals:", err.response?.data || err);
        setError("Failed to load pending referrals");
      } finally {
        setLoading(false);
      }
    };

    fetchPending();
  }, []);

  if (loading) return <p>Loading pending referrals…</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div style={{ maxWidth: "800px" }}>
      <h2>Pending Referrals</h2>

      {referrals.length === 0 && (
        <p style={{ marginTop: "20px" }}>No pending referrals at the moment.</p>
      )}

      <ul style={{ listStyle: "none", padding: 0, marginTop: "20px" }}>
        {referrals.map((ref) => (
          <li
            key={ref.id}
            style={{
              border: "2px solid orange",
              borderRadius: "8px",
              padding: "16px",
              marginBottom: "16px",
              background: "#fff7e6",
            }}
          >
            <p><strong>Referral ID:</strong> {ref.id}</p>
            <p><strong>VHT:</strong> {ref.vht_name || "Unknown"}</p>
            <p><strong>Facility:</strong> {ref.referred_to_facility}</p>
            <p><strong>Reason:</strong> {ref.reason || "—"}</p>

            <p>
              <strong>Status:</strong>{" "}
              <span style={{ color: "orange", fontWeight: "bold" }}>
                {ref.status}
              </span>
            </p>

            <p>
              <strong>Created:</strong>{" "}
              {new Date(ref.created_at).toLocaleString()}
            </p>

            <button
              onClick={() => navigate(`/supervisor/referrals/${ref.id}`)}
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
              Review Referral
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
