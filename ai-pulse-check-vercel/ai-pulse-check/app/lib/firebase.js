import { initializeApp, getApps, cert } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

let db = null;

try {
  if (!getApps().length) {
    const pk = process.env.FIREBASE_PRIVATE_KEY;
    const projectId = (process.env.FIREBASE_PROJECT_ID || "").replace(/[\r\n]+/g, "").trim();
    const clientEmail = (process.env.FIREBASE_CLIENT_EMAIL || "").replace(/[\r\n]+/g, "").trim();
    if (pk && projectId && clientEmail) {
      initializeApp({
        credential: cert({
          projectId,
          clientEmail,
          privateKey: pk.replace(/\\n/g, "\n"),
        }),
      });
    }
  }
  if (getApps().length) {
    db = getFirestore();
  }
} catch (e) {
  console.error("Firebase init failed:", e.message);
}

export { db };
