import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../api/axios";

export default function VHTStartFollowup() {
  const { referralId } = useParams();
  const navigate = useNavigate();

  const [referral, setReferral] = useState(null);
  const [loading, setLoading] = useState(true);

  const [visitDate, setVisitDate] = useState("");
  const [adherence, setAdherence] = useState("");
  const [symptoms, setSymptoms] = useState("");
  const [notes, setNotes] = useState("");

  // Load referral details for header card
  useEffect(() => {
    const fetchReferral = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await api.get(`/api/v1/referrals/${referralId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setReferral(res.data);
      } catch (err) {
        console.error("Error loading referral:", err.response?.data || err);
      } finally {
        setLoading(false);
      }
    };

    fetchReferral();
  }, [referralId]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");
      await api.post(
        "/api/v1/followups/",
        {
          referral_id: Number(referralId),
          visit_date: visitDate,
          adherence_status: adherence,
          symptoms_status: symptoms,
          notes,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      navigate(`/vht/referrals/${referralId}`);
    } catch (err) {
      console.error("Error creating follow-up:", err.response?.data || err);
      alert("Failed to create follow-up");
    }
  };

  if (loading) return <p>Loading…</p>;

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto" }}>
      <h2>New Follow-Up</h2>

      {/* HEADER CARD */}
      <div
        style={{
          border: "1px solid #ddd",
          borderRadius: "8px",
          padding: "16px",
          marginBottom: "20px",
          background: "#fafafa",
        }}
      >
        <h3 style={{ marginTop: 0 }}>Referral Summary</h3>

        <p><strong>Referral ID:</strong> {referralId}</p>

        {referral && (
          <>
            <p><strong>Facility:</strong> {referral.referred_to_facility}</p>
            <p><strong>Reason:</strong> {referral.reason || "—"}</p>

            <div style={{ marginTop: "10px" }}>
              <p><strong>Symptoms:</strong></p>
              <ul style={{ margin: 0, paddingLeft: "20px" }}>
                <li>Cough: {referral.screening.cough ? "Yes" : "No"}</li>
                <li>Fever: {referral.screening.fever ? "Yes" : "No"}</li>
                <li>Night Sweats: {referral.screening.night_sweats ? "Yes" : "No"}</li>
                <li>Weight Loss: {referral.screening.weight_loss ? "Yes" : "No"}</li>
              </ul>
            </div>

            <p style={{ marginTop: "10px" }}>
              <strong>Risk Score:</strong>{" "}
              <span style={{ fontWeight: "bold" }}>
                {referral.screening.risk_score}
              </span>
            </p>
          </>
        )}
      </div>

      {/* FOLLOW-UP FORM */}
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "16px",
          marginTop: "20px",
        }}
      >
        {/* Visit Date */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <label style={{ marginBottom: "6px", fontWeight: "bold" }}>
            Visit Date
          </label>
          <input
            type="date"
            value={visitDate}
            onChange={(e) => setVisitDate(e.target.value)}
            required
            style={{
              padding: "10px",
              borderRadius: "6px",
              border: "1px solid #ccc",
            }}
          />
        </div>

        {/* Adherence */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <label style={{ marginBottom: "6px", fontWeight: "bold" }}>
            Adherence Status
          </label>
          <select
            value={adherence}
            onChange={(e) => setAdherence(e.target.value)}
            style={{
              padding: "10px",
              borderRadius: "6px",
              border: "1px solid #ccc",
            }}
          >
            <option value="">Select</option>
            <option value="GOOD">Good</option>
            <option value="FAIR">Fair</option>
            <option value="POOR">Poor</option>
          </select>
        </div>

        {/* Symptoms */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <label style={{ marginBottom: "6px", fontWeight: "bold" }}>
            Symptoms Status
          </label>
          <select
            value={symptoms}
            onChange={(e) => setSymptoms(e.target.value)}
            style={{
              padding: "10px",
              borderRadius: "6px",
              border: "1px solid #ccc",
            }}
          >
            <option value="">Select</option>
            <option value="IMPROVING">Improving</option>
            <option value="SAME">Same</option>
            <option value="WORSENING">Worsening</option>
          </select>
        </div>

        {/* Notes */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <label style={{ marginBottom: "6px", fontWeight: "bold" }}>
            Notes
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={4}
            style={{
              padding: "10px",
              borderRadius: "6px",
              border: "1px solid #ccc",
            }}
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          style={{
            background: "green",
            color: "white",
            padding: "12px",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "16px",
            marginTop: "10px",
          }}
        >
          Save Follow-Up
        </button>
      </form>
    </div>
  );
}
