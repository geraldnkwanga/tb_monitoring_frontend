// File: src/pages/supervisor/SupervisorScreeningDetails.jsx

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../api/axios";

export default function SupervisorScreeningDetails() {
  const { id } = useParams();

  const [screening, setScreening] = useState(null);
  const [referral, setReferral] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadScreening = async () => {
      try {
        const token = localStorage.getItem("token");

        // Load screening
        const s = await api.get(`/api/v1/supervisor/screenings/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setScreening(s.data);

        // Load referral if exists
        if (s.data.referral_id) {
          const r = await api.get(`/api/v1/supervisor/referrals/${s.data.referral_id}`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          setReferral(r.data);
        }
      } catch (err) {
        console.error("Error loading screening:", err.response?.data || err);
        setError("Failed to load screening details");
      } finally {
        setLoading(false);
      }
    };

    loadScreening();
  }, [id]);

  const updateStatus = async (newStatus) => {
    try {
      const token = localStorage.getItem("token");
      await api.post(
        `/api/v1/supervisor/screenings/${id}/review`,
        null,
        {
          params: { status: newStatus },
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      alert(`Screening ${newStatus.toLowerCase()}`);
      window.location.reload();
    } catch (err) {
      console.error("Error updating screening:", err.response?.data || err);
      alert("Failed to update screening");
    }
  };

  if (loading) return <p>Loading screening…</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!screening) return <p>Screening not found.</p>;

  return (
    <div style={{ maxWidth: "700px" }}>
      <h2>Screening Details</h2>

      {/* Screening Summary */}
      <div
        style={{
          border: "1px solid #ccc",
          borderRadius: "8px",
          padding: "16px",
          background: "#fafafa",
          marginBottom: "20px",
        }}
      >
        <h3 style={{ marginTop: 0 }}>Screening Summary</h3>

        <p><strong>Screening ID:</strong> {screening.id}</p>
        <p><strong>VHT:</strong> {screening.vht_name || "Unknown"}</p>
        <p><strong>Date:</strong> {new Date(screening.created_at).toLocaleString()}</p>

        <p>
          <strong>Status:</strong>{" "}
          <span
            style={{
              color:
                screening.status === "PENDING"
                  ? "orange"
                  : screening.status === "APPROVED"
                  ? "green"
                  : "red",
              fontWeight: "bold",
            }}
          >
            {screening.status}
          </span>
        </p>

        <p>
          <strong>Risk Score:</strong>{" "}
          <span style={{ fontWeight: "bold" }}>{screening.risk_score}</span>
        </p>
      </div>

      {/* Symptoms */}
      <h3>Symptoms</h3>
      <div
        style={{
          border: "1px solid #ddd",
          borderRadius: "8px",
          padding: "16px",
          marginBottom: "20px",
        }}
      >
        <p><strong>Cough:</strong> {screening.cough ? "Yes" : "No"}</p>
        <p><strong>Fever:</strong> {screening.fever ? "Yes" : "No"}</p>
        <p><strong>Night Sweats:</strong> {screening.night_sweats ? "Yes" : "No"}</p>
        <p><strong>Weight Loss:</strong> {screening.weight_loss ? "Yes" : "No"}</p>
        <p><strong>HIV Status:</strong> {screening.hiv_status || "Unknown"}</p>
      </div>

      {/* Referral Info */}
      <h3>Referral</h3>
      {!referral && <p>No referral created for this screening.</p>}

      {referral && (
        <div
          style={{
            border: "1px solid #ddd",
            borderRadius: "8px",
            padding: "16px",
            marginBottom: "20px",
            background: "#fff",
          }}
        >
          <p><strong>Referral ID:</strong> {referral.id}</p>
          <p><strong>Facility:</strong> {referral.referred_to_facility}</p>
          <p><strong>Reason:</strong> {referral.reason || "—"}</p>
          <p><strong>Status:</strong> {referral.status}</p>
        </div>
      )}

      {/* Approval Buttons */}
      <div style={{ marginTop: "30px", display: "flex", gap: "12px" }}>
        <button
          onClick={() => updateStatus("APPROVED")}
          style={{
            background: "green",
            color: "white",
            padding: "10px 16px",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Approve Screening
        </button>

        <button
          onClick={() => updateStatus("REJECTED")}
          style={{
            background: "red",
            color: "white",
            padding: "10px 16px",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Reject Screening
        </button>
      </div>
    </div>
  );
}
