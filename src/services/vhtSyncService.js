// ============================================================
// File: src/services/vhtSyncService.js
// Purpose: VHT-side sync logic using local PostgreSQL
// ============================================================

import api from "../api/axios";
import pg from "pg";

const pool = new pg.Pool({
  user: "postgres",
  host: "localhost",
  database: "tb_local_vht",
  password: "password",
  port: 5432,
});

export async function runVhtSync() {
  const client = await pool.connect();

  try {
    // 1. Load unsynced data from local PostgreSQL
    const patients = (await client.query("SELECT * FROM patients WHERE synced = false")).rows;
    const screenings = (await client.query("SELECT * FROM screenings WHERE synced = false")).rows;
    const referrals = (await client.query("SELECT * FROM referrals WHERE synced = false")).rows;
    const followups = (await client.query("SELECT * FROM followups WHERE synced = false")).rows;

    const lastSync = (
      await client.query("SELECT last_sync FROM sync_state LIMIT 1")
    ).rows[0]?.last_sync || "2000-01-01T00:00:00";

    const payload = {
      device_id: "vht-001",
      last_sync: lastSync,
      patients,
      screenings,
      referrals,
      followups,
    };

    // 2. Send sync request to central server
    const response = await api.post("/api/v1/sync", payload);
    const data = response.data;

    // 3. Mark uploaded items as synced
    await client.query("UPDATE patients SET synced = true WHERE synced = false");
    await client.query("UPDATE screenings SET synced = true WHERE synced = false");
    await client.query("UPDATE referrals SET synced = true WHERE synced = false");
    await client.query("UPDATE followups SET synced = true WHERE synced = false");

    // 4. Apply supervisor updates
    for (const update of data.supervisor_updates) {
      await client.query(
        "UPDATE referrals SET status = $1, notes = $2 WHERE id = $3",
        [update.status, update.notes, update.id]
      );
    }

    // 5. Update last sync timestamp
    await client.query("UPDATE sync_state SET last_sync = $1", [data.server_time]);

    return {
      success: true,
      uploaded: data.uploaded,
      supervisor_updates: data.supervisor_updates,
    };
  } catch (err) {
    console.error("VHT sync error:", err);
    return { success: false, error: err.message };
  } finally {
    client.release();
  }
}
