import type { Env } from "./auth"
import { originAllowed } from "./chat"
import { validCount, type CountEvent } from "../src/lib/count-events"

/**
 * POST /api/count: cookie-free daily totals (src/lib/counts.ts).
 *
 * One row per (UTC day, event, key) in `daily_counts`; each request adds one.
 * Nothing about the visitor is read or stored: no cookies, no IP, no hash of
 * either, no user agent, no page address. That is what the privacy policy
 * promises, so this handler must never grow a per-visitor rate limit backed by
 * storage. Abuse is bounded instead by:
 * - the Origin check (the same one /api/chat uses);
 * - the fixed event and key lists, so only known rows can ever exist;
 * - a per-row daily ceiling, so a script can distort one day's total but not
 *   grow it without limit.
 *
 * Counting is best-effort and invisible: a missing table or a D1 error still
 * answers 204, so no page ever waits on or breaks because of it.
 */
export const COUNT_LIMITS = { maxBodyBytes: 200, perRowDaily: 50_000 }

const noContent = () => new Response(null, { status: 204, headers: { "cache-control": "no-store" } })
const fail = (error: string, status: number) =>
  new Response(JSON.stringify({ error }), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } })

export const utcDay = (now = Date.now()) => new Date(now).toISOString().slice(0, 10)

export async function handleCount(req: Request, env: Pick<Env, "DB" | "BETTER_AUTH_URL">, now = Date.now()): Promise<Response> {
  if (req.method !== "POST") return fail("method not allowed", 405)
  if (!originAllowed(req, env)) return fail("forbidden", 403)

  const text = await req.text()
  if (text.length > COUNT_LIMITS.maxBodyBytes) return fail("payload too large", 413)
  let body: { event?: unknown; key?: unknown }
  try {
    body = JSON.parse(text)
  } catch {
    return fail("bad json", 400)
  }
  if (!body || typeof body !== "object" || !validCount(body.event, body.key)) return fail("bad payload", 400)

  await addCount(env, body.event, body.key as string, now) // validCount checked the key is a known string
  return noContent()
}

/**
 * Adds `n` (default one) to today's row. Also used directly by Worker code that
 * counts its own events (newsletter signups, plan reminders), which never pass
 * through POST /api/count.
 */
export async function addCount(env: Pick<Env, "DB">, event: CountEvent, key: string, now = Date.now(), n = 1): Promise<void> {
  const add = Math.max(1, Math.floor(n))
  try {
    await env.DB.prepare(
      `INSERT INTO daily_counts (day, event, key, count) VALUES (?1, ?2, ?3, MIN(?5, ?4))
       ON CONFLICT (day, event, key) DO UPDATE SET count = MIN(count + ?5, ?4) WHERE count < ?4`,
    )
      .bind(utcDay(now), event, key, COUNT_LIMITS.perRowDaily, add)
      .run()
  } catch {
    // Table not migrated yet, or D1 unavailable: the count is lost, the page is not.
  }
}

/** Owner view: every row since `days` days ago (UTC), newest first. */
export async function countsSince(env: Pick<Env, "DB">, days: number, now = Date.now()) {
  const since = utcDay(now - (days - 1) * 86_400_000)
  const rows = await env.DB.prepare(
    "SELECT day, event, key, count FROM daily_counts WHERE day >= ? ORDER BY day DESC, event, count DESC",
  )
    .bind(since)
    .all<{ day: string; event: string; key: string; count: number }>()
  return { since, rows: rows.results }
}
