// File: src/pages/supervisor/SupervisorReferralDetails.jsx

import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../api/axios";

export default function SupervisorReferralDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [referral, setReferral] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchReferral = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await api.get(`/api/v1/referrals/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setReferral(res.data);
      } catch (err) {
        console.error("Error loading referral:", err.response?.data || err);
        setError("Failed to load referral details");
      } finally {
        setLoading(false);
      }
    };

    fetchReferral();
  }, [id]);

  const updateStatus = async (newStatus) => {
    try {
      const token = localStorage.getItem("token");
      await api.patch(
        `/api/v1/referrals/${id}`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert(`Referral ${newStatus}`);
      navigate("/supervisor/pending-referrals");
    } catch (err) {
      console.error("Error updating referral:", err.response?.data || err);
      alert("Failed to update referral");
    }
  };

  if (loading) return <p>Loading referral…</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!referral) return <p>Referral not found.</p>;

  return (
    <div style={{ maxWidth: "700px" }}>
      <h2>Referral Review</h2>

      {/* Referral Summary */}
      <div
        style={{
          border: "1px solid #ccc",
          borderRadius: "8px",
          padding: "16px",
          marginBottom: "20px",
          background: "#fafafa",
        }}
      >
        <h3 style={{ marginTop: 0 }}>Referral Summary</h3>

        <p><strong>Referral ID:</strong> {referral.id}</p>
        <p><strong>VHT:</strong> {referral.vht_name || "Unknown"}</p>
        <p><strong>Facility:</strong> {referral.referred_to_facility}</p>
        <p><strong>Reason:</strong> {referral.reason || "—"}</p>

        <p>
          <strong>Status:</strong>{" "}
          <span
            style={{
              color:
                referral.status === "PENDING"
                  ? "orange"
                  : referral.status === "APPROVED"
                  ? "green"
                  : "red",
            }}
          >
            {referral.status}
          </span>
        </p>

        <p>
          <strong>Created:</strong>{" "}
          {new Date(referral.created_at).toLocaleString()}
        </p>
      </div>

      {/* Screening Information */}
      <h3>Screening Information</h3>

      <div
        style={{
          border: "1px solid #ddd",
          borderRadius: "8px",
          padding: "16px",
          marginBottom: "20px",
        }}
      >
        <p><strong>Cough:</strong> {referral.screening.cough ? "Yes" : "No"}</p>
        <p><strong>Fever:</strong> {referral.screening.fever ? "Yes" : "No"}</p>
        <p><strong>Night Sweats:</strong> {referral.screening.night_sweats ? "Yes" : "No"}</p>
        <p><strong>Weight Loss:</strong> {referral.screening.weight_loss ? "Yes" : "No"}</p>
        <p><strong>HIV Status:</strong> {referral.screening.hiv_status || "Unknown"}</p>

        <p>
          <strong>Risk Score:</strong>{" "}
          <span style={{ fontWeight: "bold" }}>
            {referral.screening.risk_score}
          </span>
        </p>
      </div>

      {/* Follow-Up History */}
      <h3>Follow-Up History</h3>

      {(!referral.followups || referral.followups.length === 0) && (
        <p>No follow-ups recorded yet.</p>
      )}

      <ul style={{ listStyle: "none", padding: 0 }}>
        {referral.followups?.map((fu) => (
          <li
            key={fu.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "12px",
              marginBottom: "12px",
            }}
          >
            <p><strong>Visit Date:</strong> {fu.visit_date}</p>
            <p><strong>Adherence:</strong> {fu.adherence_status}</p>
            <p><strong>Symptoms:</strong> {fu.symptoms_status}</p>
            <p><strong>Notes:</strong> {fu.notes || "—"}</p>
          </li>
        ))}
      </ul>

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
          Approve Referral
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
          Reject Referral
        </button>
      </div>
    </div>
  );
}
