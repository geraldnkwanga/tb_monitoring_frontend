import { useState } from "react";
import api from "../../api/axios";

export default function VHTStartScreening() {
  const [patientId, setPatientId] = useState("");
  const [cough, setCough] = useState(false);
  const [fever, setFever] = useState(false);
  const [nightSweats, setNightSweats] = useState(false);
  const [weightLoss, setWeightLoss] = useState(false);
  const [hivStatus, setHivStatus] = useState("unknown");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
  e.preventDefault();

  const payload = {
    patient_external_id: patientId,
    device_screening_id: crypto.randomUUID(),
    cough,
    fever,
    night_sweats: nightSweats,
    weight_loss: weightLoss,
    hiv_status: hivStatus,
    created_by_id: Number(localStorage.getItem("user_id")),
  };

    try {
      await api.post("/api/v1/screenings/create", {
        patient_external_id: patientId,
        device_screening_id: crypto.randomUUID(),
        cough,
        fever,
        night_sweats: nightSweats,
        weight_loss: weightLoss,
        hiv_status: hivStatus,
        created_by_id: Number(localStorage.getItem("user_id")),
      });

      setMessage("Screening submitted!");
      setPatientId("");
      setCough(false);
      setFever(false);
      setNightSweats(false);
      setWeightLoss(false);
      setHivStatus("unknown");
    } catch (err) {
      console.error(err);
      setMessage("Error submitting screening");
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "0 auto" }}>
      <h1>Start Screening</h1>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>

        {/* Patient ID */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <label>Patient External ID</label>
          <input
            value={patientId}
            onChange={(e) => setPatientId(e.target.value)}
            style={{ padding: "8px" }}
          />
        </div>

        {/* Symptoms */}
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <label><strong>Symptoms</strong></label>

          <label>
            <input type="checkbox" checked={cough} onChange={() => setCough(!cough)} />
            Cough
          </label>

          <label>
            <input type="checkbox" checked={fever} onChange={() => setFever(!fever)} />
            Fever
          </label>

          <label>
            <input type="checkbox" checked={nightSweats} onChange={() => setNightSweats(!nightSweats)} />
            Night Sweats
          </label>

          <label>
            <input type="checkbox" checked={weightLoss} onChange={() => setWeightLoss(!weightLoss)} />
            Weight Loss
          </label>
        </div>

        {/* HIV Status */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <label>HIV Status</label>
          <select
            value={hivStatus}
            onChange={(e) => setHivStatus(e.target.value)}
            style={{ padding: "8px" }}
          >
            <option value="unknown">Unknown</option>
            <option value="positive">Positive</option>
            <option value="negative">Negative</option>
          </select>
        </div>

        <button type="submit" style={{ padding: "10px", marginTop: "8px" }}>
          Submit
        </button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
}
