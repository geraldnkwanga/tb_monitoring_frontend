// ============================================================
// File: src/storage/localDb.js
// Purpose: Local offline DB helpers for VHT sync
// ============================================================

// Example using Dexie.js or your IndexedDB wrapper

export async function getUnsyncedPatients() {
  return db.patients.where("synced").equals(false).toArray();
}

export async function getUnsyncedScreenings() {
  return db.screenings.where("synced").equals(false).toArray();
}

export async function getUnsyncedReferrals() {
  return db.referrals.where("synced").equals(false).toArray();
}

export async function getUnsyncedFollowups() {
  return db.followups.where("synced").equals(false).toArray();
}

export async function markPatientsSynced(list) {
  for (const item of list) {
    await db.patients.update(item.id, { synced: true });
  }
}

export async function markScreeningsSynced(list) {
  for (const item of list) {
    await db.screenings.update(item.id, { synced: true });
  }
}

export async function markReferralsSynced(list) {
  for (const item of list) {
    await db.referrals.update(item.id, { synced: true });
  }
}

export async function markFollowupsSynced(list) {
  for (const item of list) {
    await db.followups.update(item.id, { synced: true });
  }
}

export async function applySupervisorUpdates(updates) {
  for (const update of updates) {
    await db.referrals.update(update.id, {
      status: update.status,
      notes: update.notes,
      synced: true
    });
  }
}
