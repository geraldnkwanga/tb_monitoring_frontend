// File: src/pages/vht/VHTMyScreenings.jsx
// Purpose: Lists screenings created by the VHT and provides a button to start a referral.

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

export default function VHTMyScreenings() {
  const [items, setItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    api.get("/api/v1/screenings/my", {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => setItems(res.data))
      .catch(err => console.error("My screenings error:", err.response?.data || err));
  }, []);

  const handleRefer = (screeningId) => {
  navigate(`/vht/referral/${screeningId}`);
   };


  return (
    <div>
      <h1>My Screenings</h1>

      <ul>
        {items.map(s => (
          <li key={s.id} style={{ marginBottom: "12px" }}>
            <strong>Screening #{s.id}</strong> — Risk Score: {s.risk_score}

            {s.referral_recommended ? (
              <button onClick={() => handleRefer(s.id)}>
              Refer Patient
             </button>

            ) : (
              <span style={{ marginLeft: "10px", color: "gray" }}>
                No referral needed
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

