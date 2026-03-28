// ============================================================
// File: src/pages/supervisor/SupervisorSync.jsx
// Purpose: Supervisor-side sync page (refresh + Copilot summary)
// ============================================================

import { useState } from "react";
import api from "../../api/axios";

export default function SupervisorSync() {
  const [loading, setLoading] = useState(false);
  const [lastSync, setLastSync] = useState(
    localStorage.getItem("supervisor_last_sync") || null
  );

  const [summary, setSummary] = useState("");
  const [newScreenings, setNewScreenings] = useState([]);
  const [newReferrals, setNewReferrals] = useState([]);
  const [newFollowups, setNewFollowups] = useState([]);

  const runSupervisorSync = async () => {
    setLoading(true);
    setSummary("");

    try {
      const syncTime = lastSync || "2000-01-01T00:00:00";

      const response = await api.get("/api/v1/supervisor/sync", {
        params: { last_sync: syncTime },
      });

      const data = response.data;

      setNewScreenings(data.new_screenings || []);
      setNewReferrals(data.new_referrals || []);
      setNewFollowups(data.new_followups || []);
      setSummary(data.copilot_summary || "Sync completed.");

      // Save new sync timestamp
      localStorage.setItem("supervisor_last_sync", data.server_time);
      setLastSync(data.server_time);
    } catch (err) {
      console.error("Supervisor sync error:", err);
      setSummary("Sync failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "800px" }}>
      <h2>Supervisor Sync</h2>

      <div
        style={{
          border: "1px solid #ddd",
          borderRadius: "8px",
          padding: "20px",
          background: "#fafafa",
          marginTop: "20px",
        }}
      >
        <p>
          Sync your dashboard to fetch the latest screenings, referrals, and
          follow-ups from VHTs. Copilot will analyze the new data and provide a
          summary.
        </p>

        <button
          onClick={runSupervisorSync}
          disabled={loading}
          style={{
            background: "#007bff",
            color: "white",
            padding: "10px 16px",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            marginTop: "10px",
            width: "100%",
          }}
        >
          {loading ? "Syncing..." : "Run Sync"}
        </button>

        {summary && (
          <p
            style={{
              marginTop: "15px",
              color: summary.includes("failed") ? "red" : "green",
              fontWeight: "bold",
            }}
          >
            {summary}
          </p>
        )}

        {lastSync && (
          <p style={{ marginTop: "10px", fontSize: "14px", color: "#666" }}>
            Last synced: {new Date(lastSync).toLocaleString()}
          </p>
        )}
      </div>

      {/* Results Section */}
      <div
        style={{
          border: "1px solid #eee",
          borderRadius: "8px",
          padding: "16px",
          marginTop: "20px",
          background: "white",
        }}
      >
        <h3 style={{ marginTop: 0 }}>Sync Results</h3>

        <p><strong>New Screenings:</strong> {newScreenings.length}</p>
        <p><strong>Updated Referrals:</strong> {newReferrals.length}</p>
        <p><strong>Updated Follow-ups:</strong> {newFollowups.length}</p>

        {(newScreenings.length > 0 ||
          newReferrals.length > 0 ||
          newFollowups.length > 0) && (
          <div style={{ marginTop: "15px" }}>
            <h4>Details</h4>

            {newScreenings.length > 0 && (
              <div>
                <h5>New Screenings</h5>
                <ul>
                  {newScreenings.map((s) => (
                    <li key={s.id}>
                      Screening #{s.id} — Risk Score: {s.risk_score}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {newReferrals.length > 0 && (
              <div>
                <h5>Updated Referrals</h5>
                <ul>
                  {newReferrals.map((r) => (
                    <li key={r.id}>
                      Referral #{r.id} — Status: {r.status}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {newFollowups.length > 0 && (
              <div>
                <h5>Updated Follow-ups</h5>
                <ul>
                  {newFollowups.map((f) => (
                    <li key={f.id}>
                      Follow-up #{f.id} — Status: {f.status}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
