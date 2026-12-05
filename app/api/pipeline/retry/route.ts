import { timingSafeEqual } from "node:crypto";
import { attemptDelivery, openPipeline } from "@/lib/pipeline.mjs";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const secret = process.env.PIPELINE_RETRY_SECRET;
  if (!secret) return Response.json({ error: "Retry is unavailable." }, { status: 503 });

  const expected = Buffer.from(`Bearer ${secret}`);
  const received = Buffer.from(request.headers.get("authorization") ?? "");
  if (expected.length !== received.length || !timingSafeEqual(expected, received)) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }

  try {
    const db = openPipeline();
    try {
      const counts = { accepted: 0, pending: 0, failed: 0 };
      const deadline = Date.now() + 15_000;
      for (let index = 0; index < 10 && Date.now() < deadline; index++) {
        const status = await attemptDelivery(db);
        if (!status) break;
        counts[status]++;
      }
      return Response.json(counts);
    } finally {
      db.close();
    }
  } catch {
    console.error("[Pipeline] Retry batch could not complete");
    return Response.json({ error: "Retry batch failed." }, { status: 503 });
  }
}
