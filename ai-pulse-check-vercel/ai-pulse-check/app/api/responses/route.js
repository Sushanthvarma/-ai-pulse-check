import { db } from "../../lib/firebase";

const COLLECTION = "survey_responses";

// POST — save a new response
export async function POST(request) {
  if (!db) {
    return Response.json({ error: "Firebase not configured" }, { status: 503 });
  }
  try {
    const body = await request.json();
    const id = "resp_" + Date.now() + "_" + Math.random().toString(36).slice(2, 8);
    const entry = { ...body, _ts: new Date().toISOString(), _id: id };
    await db.collection(COLLECTION).doc(id).set(entry);
    return Response.json({ ok: true, id });
  } catch (err) {
    console.error("Save response error:", err);
    return Response.json({ error: err.message }, { status: 500 });
  }
}

// GET — read all responses (admin)
export async function GET() {
  if (!db) {
    return Response.json({ responses: [], count: 0, error: "Firebase not configured" });
  }
  try {
    const snapshot = await db.collection(COLLECTION).orderBy("_ts", "desc").limit(500).get();
    const responses = [];
    snapshot.forEach((doc) => responses.push(doc.data()));
    return Response.json({ responses, count: responses.length });
  } catch (err) {
    console.error("Load responses error:", err);
    return Response.json({ responses: [], count: 0, error: err.message });
  }
}
