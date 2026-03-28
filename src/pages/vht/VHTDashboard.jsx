// File: src/pages/vht/VHTDashboard.jsx

import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function VHTDashboard() {
  const [me, setMe] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.get("/api/v1/vht/me")
      .then(res => setMe(res.data))
      .catch(() => setError("Failed to load VHT profile"));
  }, []);

  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!me) return <p>Loading VHT dashboard...</p>;

  return (
    <div>
      <h1>Welcome, {me.username}</h1>
      <p>Role: {me.role}</p>
    </div>
  );
}
