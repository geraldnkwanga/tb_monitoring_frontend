// File: src/pages/supervisor/SupervisorReferrals.jsx

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

export default function SupervisorReferrals() {
  const [referrals, setReferrals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchReferrals = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await api.get("/api/v1/referrals", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setReferrals(res.data);
      } catch (err) {
        console.error("Error loading referrals:", err.response?.data || err);
        setError("Failed to load referrals");
      } finally {
        setLoading(false);
      }
    };

    fetchReferrals();
  }, []);

  if (loading) return <p>Loading referrals…</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div style={{ maxWidth: "800px" }}>
      <h2>All Referrals</h2>

      {referrals.length === 0 && <p>No referrals found.</p>}

      <ul style={{ listStyle: "none", padding: 0, marginTop: "20px" }}>
        {referrals.map((ref) => (
          <li
            key={ref.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "16px",
              marginBottom: "16px",
              background: "#fafafa",
            }}
          >
            <p><strong>Referral ID:</strong> {ref.id}</p>
            <p><strong>VHT:</strong> {ref.vht_name || "Unknown"}</p>
            <p><strong>Facility:</strong> {ref.referred_to_facility}</p>
            <p><strong>Reason:</strong> {ref.reason || "—"}</p>

            <p>
              <strong>Status:</strong>{" "}
              <span
                style={{
                  color:
                    ref.status === "PENDING"
                      ? "orange"
                      : ref.status === "APPROVED"
                      ? "green"
                      : "red",
                  fontWeight: "bold",
                }}
              >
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
