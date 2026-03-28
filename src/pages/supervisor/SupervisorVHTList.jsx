// File: src/pages/supervisor/SupervisorVHTList.jsx

import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function SupervisorVHTList() {
  const [vhts, setVHTs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchVHTs = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await api.get("/api/v1/supervisor/vhts", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setVHTs(res.data);
      } catch (err) {
        console.error("VHT list error:", err.response?.data || err);
        setError("Failed to load VHTs");
      } finally {
        setLoading(false);
      }
    };

    fetchVHTs();
  }, []);

  if (loading) return <p>Loading VHTs…</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div style={{ maxWidth: "800px" }}>
      <h2>VHTs</h2>

      {vhts.length === 0 && <p>No VHTs found.</p>}

      <ul style={{ listStyle: "none", padding: 0, marginTop: "20px" }}>
        {vhts.map((v) => (
          <li
            key={v.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "16px",
              marginBottom: "12px",
              background: "#fafafa",
            }}
          >
            <p style={{ margin: 0, fontWeight: "bold" }}>{v.name}</p>
            <p style={{ margin: "4px 0" }}>
              <strong>Phone:</strong> {v.phone}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
