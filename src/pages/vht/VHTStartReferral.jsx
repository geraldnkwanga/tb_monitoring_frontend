// File: src/pages/vht/VHTStartReferral.jsx

import { useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../api/axios";

export default function CreateReferral() {
  const { screeningId } = useParams();   // ← FIXED

  const [facility, setFacility] = useState("");
  const [reason, setReason] = useState("");
  const [message, setMessage] = useState("");

  if (!screeningId) {
    return <p>Error: No screening selected for referral.</p>;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    try {
     await api.post(
  "/api/v1/referrals",
  {
    screening_id: Number(screeningId),
    referred_to_facility: facility,   // ← FIXED
    reason
  },
  {
    headers: { Authorization: `Bearer ${token}` }
  }
   );


      setMessage("Referral created successfully!");
      setFacility("");
      setReason("");
    } catch (err) {
      console.error("Create referral error:", err.response?.data || err);
      setMessage("Error creating referral");
    }
  };

  return (
    <div>
      <h2>Create Referral</h2>

      <form
      onSubmit={handleSubmit}
      style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "400px" }}
>
        <input
          placeholder="Health Facility"
          value={facility}
          onChange={(e) => setFacility(e.target.value)}
        />

        <textarea
          placeholder="Reason for referral"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
        />

        <button type="submit">Submit Referral</button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
}
