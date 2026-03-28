// File: src/pages/vht/VHTMyReferrals.jsx

import { useEffect, useState } from "react";
import api from "../../api/axios";
import { useNavigate } from "react-router-dom";

export default function VHTMyReferrals() {
  const [referrals, setReferrals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ⭐ You forgot this line — this is why View Details wasn't working
  const navigate = useNavigate();

  useEffect(() => {
    const fetchReferrals = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await api.get("/api/v1/referrals/my", {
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

  // DELETE HANDLER
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this referral?"
    );
    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");
      await api.delete(`/api/v1/referrals/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setReferrals((prev) => prev.filter((r) => r.id !== id));
    } catch (err) {
      console.error("Delete referral error:", err.response?.data || err);
      alert("Failed to delete referral");
    }
  };

  if (loading) return <p>Loading referrals…</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div style={{ maxWidth: "600px" }}>
      <h2>My Referrals</h2>

      {referrals.length === 0 && (
        <p>You have not created any referrals yet.</p>
      )}

      <ul style={{ listStyle: "none", padding: 0 }}>
        {referrals.map((ref) => (
          <li
            key={ref.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "8px",
              padding: "12px",
              marginBottom: "12px",
            }}
          >
            <p><strong>Referral ID:</strong> {ref.id}</p>
            <p><strong>Screening ID:</strong> {ref.screening_id}</p>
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
                }}
              >
                {ref.status}
              </span>
            </p>

            <p>
              <strong>Created:</strong>{" "}
              {new Date(ref.created_at).toLocaleString()}
            </p>

            {/* ⭐ View Details button now works */}
            <button
              onClick={() => navigate(`/vht/referrals/${ref.id}`)}
              style={{
                background: "#007bff",
                color: "white",
                border: "none",
                padding: "6px 12px",
                borderRadius: "4px",
                cursor: "pointer",
                marginRight: "8px",
              }}
            >
              View Details
            </button>

            <button
              onClick={() => handleDelete(ref.id)}
              style={{
                background: "red",
                color: "white",
                border: "none",
                padding: "6px 12px",
                borderRadius: "4px",
                cursor: "pointer",
                marginTop: "8px",
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
