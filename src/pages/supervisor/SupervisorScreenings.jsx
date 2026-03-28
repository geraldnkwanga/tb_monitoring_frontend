// File: src/pages/supervisor/SupervisorScreenings.jsx

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

export default function SupervisorScreenings() {
  const [screenings, setScreenings] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [sortBy, setSortBy] = useState("date_desc");
  const [riskFilter, setRiskFilter] = useState("ALL");
  const [vhtFilter, setVhtFilter] = useState("ALL");
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchScreenings = async () => {
      try {
        const token = localStorage.getItem("access_token");
       const res = await api.get("/api/v1/screenings/all", {
       headers: { Authorization: `Bearer ${token}` },
      });
        setScreenings(res.data);
        setFiltered(res.data);
      } catch (err) {
        console.error("Error loading screenings:", err.response?.data || err);
        setError("Failed to load screenings");
      } finally {
        setLoading(false);
      }
    };

    fetchScreenings();
  }, []);

  // Apply search + sorting + filtering
  useEffect(() => {
    let data = [...screenings];

    // SEARCH
    if (search.trim() !== "") {
      const q = search.toLowerCase();

      data = data.filter((s) => {
        return (
          String(s.id).includes(q) ||
          (s.patient_name && s.patient_name.toLowerCase().includes(q)) ||
          (s.patient_external_id && String(s.patient_external_id).includes(q)) ||
          (s.vht_name && s.vht_name.toLowerCase().includes(q)) ||
          String(s.risk_score).includes(q)
        );
      });
    }

    // RISK FILTER
    if (riskFilter !== "ALL") {
      if (riskFilter === "HIGH") data = data.filter((s) => s.risk_score >= 7);
      if (riskFilter === "MEDIUM") data = data.filter((s) => s.risk_score >= 4 && s.risk_score <= 6);
      if (riskFilter === "LOW") data = data.filter((s) => s.risk_score <= 3);
    }

    // VHT FILTER
    if (vhtFilter !== "ALL") {
      data = data.filter((s) => s.vht_name === vhtFilter);
    }

    // SORTING
    if (sortBy === "date_desc") {
      data.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    } else if (sortBy === "date_asc") {
      data.sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
    } else if (sortBy === "risk_desc") {
      data.sort((a, b) => b.risk_score - a.risk_score);
    } else if (sortBy === "risk_asc") {
      data.sort((a, b) => a.risk_score - b.risk_score);
    }

    setFiltered(data);
  }, [search, sortBy, riskFilter, vhtFilter, screenings]);

  if (loading) return <p>Loading screenings…</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  const vhtNames = [...new Set(screenings.map((s) => s.vht_name).filter(Boolean))];

  return (
    <div style={{ maxWidth: "900px" }}>
      <h2>All Screenings</h2>

      {/* Search + Filters */}
      <div
        style={{
          display: "flex",
          gap: "16px",
          marginTop: "20px",
          marginBottom: "20px",
          flexWrap: "wrap",
        }}
      >
        {/* Search Bar */}
        <input
          type="text"
          placeholder="Search by ID, patient, VHT, risk score…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            flex: "1",
            minWidth: "240px",
          }}
        />

        {/* Risk Filter */}
        <select value={riskFilter} onChange={(e) => setRiskFilter(e.target.value)} style={filterStyle}>
          <option value="ALL">All Risk Levels</option>
          <option value="HIGH">High Risk (7+)</option>
          <option value="MEDIUM">Medium Risk (4–6)</option>
          <option value="LOW">Low Risk (0–3)</option>
        </select>

        {/* VHT Filter */}
        <select value={vhtFilter} onChange={(e) => setVhtFilter(e.target.value)} style={filterStyle}>
          <option value="ALL">All VHTs</option>
          {vhtNames.map((name) => (
            <option key={name} value={name}>{name}</option>
          ))}
        </select>

        {/* Sort */}
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} style={filterStyle}>
          <option value="date_desc">Newest First</option>
          <option value="date_asc">Oldest First</option>
          <option value="risk_desc">Highest Risk First</option>
          <option value="risk_asc">Lowest Risk First</option>
        </select>
      </div>

      {/* Screenings List */}
      {filtered.length === 0 && <p>No screenings match your search or filters.</p>}

      <ul style={{ listStyle: "none", padding: 0 }}>
        {filtered.map((s) => (
          <li
            key={s.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "16px",
              marginBottom: "16px",
              background: "#fafafa",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <p><strong>Screening ID:</strong> {s.id}</p>
              <RiskBadge score={s.risk_score} />
            </div>

            <p><strong>VHT:</strong> {s.vht_name || "Unknown"}</p>
            <p><strong>Date:</strong> {new Date(s.created_at).toLocaleString()}</p>

            <p><strong>Cough:</strong> {s.cough ? "Yes" : "No"}</p>
            <p><strong>Fever:</strong> {s.fever ? "Yes" : "No"}</p>
            <p><strong>Night Sweats:</strong> {s.night_sweats ? "Yes" : "No"}</p>
            <p><strong>Weight Loss:</strong> {s.weight_loss ? "Yes" : "No"}</p>

            <button
              onClick={() => navigate(`/supervisor/screenings/${s.id}`)}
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
              View Screening
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

const filterStyle = {
  padding: "10px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  minWidth: "180px",
};

function RiskBadge({ score }) {
  let color = "gray";
  let bg = "#e0e0e0";

  if (score >= 7) {
    color = "red";
    bg = "#fdecea";
  } else if (score >= 4) {
    color = "#fd7e14";
    bg = "#fff4e5";
  } else {
    color = "green";
    bg = "#e6f4ea";
  }

  return (
    <span
      style={{
        padding: "4px 10px",
        borderRadius: "12px",
        background: bg,
        color,
        fontWeight: "bold",
        fontSize: "14px",
      }}
    >
      Risk: {score}
    </span>
  );
}
