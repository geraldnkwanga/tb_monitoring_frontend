// ============================================================
// File: src/pages/vht/VHTSync.jsx
// Purpose: VHT-side sync page (offline → online)
// ============================================================

import { useState } from "react";
import { runVhtSync } from "../../services/vhtSyncService";

export default function VHTSync() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleSync = async () => {
    setLoading(true);
    const res = await runVhtSync();
    setResult(res);
    setLoading(false);
  };

  return (
    <div>
      <h2>VHT Sync</h2>
      <button onClick={handleSync} disabled={loading}>
        {loading ? "Syncing..." : "Sync Now"}
      </button>

      {result && (
        <pre style={{ marginTop: "20px" }}>
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}
