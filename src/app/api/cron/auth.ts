export function authorized(req: Request): boolean {
  const secret = process.env.CRON_SECRET;
  return !!secret && req.headers.get("authorization") === `Bearer ${secret}`;
}

/** Set INGEST_PAUSED=1 to make every cron a no-op, for example while the database is being moved. */
export function paused(): boolean {
  return process.env.INGEST_PAUSED === "1";
}
