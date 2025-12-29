// Usage: node set-admin-claim.js <UID>
// Requires: service-account.json in project root (download from Firebase Console)

import admin from "firebase-admin";
import path from "path";
import fs from "fs";

function requireServiceAccount() {
  try {
    const keyPath = path.resolve(process.cwd(), "service-account.json");
    const json = fs.readFileSync(keyPath, "utf8");
    return JSON.parse(json);
  } catch (e) {
    console.error(
      "Missing or invalid service-account.json. Download from Firebase Console → Project Settings → Service accounts → Generate new private key, and place it in the project root."
    );
    process.exit(1);
  }
}

const creds = requireServiceAccount();
admin.initializeApp({ credential: admin.credential.cert(creds) });

const uid = process.argv[2];
if (!uid) {
  console.error("Usage: node set-admin-claim.js <UID>");
  process.exit(1);
}

try {
  await admin.auth().setCustomUserClaims(uid, { admin: true });
  console.log("Admin claim set for UID:", uid);
  console.log("Now sign out and sign back in to refresh the token.");
  process.exit(0);
} catch (err) {
  console.error("Failed to set admin claim:", err);
  process.exit(1);
}
