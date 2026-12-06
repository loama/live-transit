import { db } from "@/db/client";
import { prune } from "@/ingest/runner";
import { authorized, paused } from "../auth";

export const maxDuration = 60;

export async function GET(req: Request) {
  if (!authorized(req)) return new Response("unauthorized", { status: 401 });
  if (paused()) return Response.json({ paused: true });
  await prune(db());
  return Response.json({ ok: true });
}
