import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get("/api/v1/supervisor/dashboard")
      .then(res => setStats(res.data))
      .catch(err => console.error("Dashboard error:", err));
  }, []);

  if (!stats) return <p>Loading...</p>;

  return (
    <div>
      <h1>Supervisor Dashboard</h1>

      <ul>
        <li>Total VHTs: {stats.vht_count}</li>
        <li>Total Screenings: {stats.screenings}</li>
        <li>Total Referrals: {stats.referrals}</li>
        <li>Total Follow Ups: {stats.followups}</li>
      </ul>
    </div>
  );
}
