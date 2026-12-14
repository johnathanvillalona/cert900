import { describe, expect, it } from "vitest"
import { COUNT_LIMITS, countsSince, handleCount, utcDay } from "./counts"

type Call = { sql: string; args: unknown[] }

function fakeDb({ fail = false, rows = [] as unknown[] } = {}) {
  const calls: Call[] = []
  const DB = {
    prepare(sql: string) {
      return {
        bind(...args: unknown[]) {
          calls.push({ sql, args })
          return {
            run: async () => {
              if (fail) throw new Error("no such table: daily_counts")
              return { meta: { changes: 1 } }
            },
            all: async () => ({ results: rows }),
          }
        },
      }
    },
  }
  return { env: { DB: DB as unknown as D1Database, BETTER_AUTH_URL: "https://cert900.com" }, calls }
}

const NOW = Date.UTC(2026, 11, 14, 23, 59)
const post = (body: string, headers: Record<string, string> = { Origin: "https://cert900.com" }) =>
  new Request("https://cert900.com/api/count", { method: "POST", body, headers })

describe("POST /api/count", () => {
  it("adds one to today's row for a valid event, storing nothing about the visitor", async () => {
    const { env, calls } = fakeDb()
    const res = await handleCount(
      post(JSON.stringify({ event: "quiz_start", key: "sy0-701:exam" }), {
        Origin: "https://cert900.com",
        "CF-Connecting-IP": "203.0.113.9",
        "User-Agent": "test-agent",
        Cookie: "session=abc",
      }),
      env,
      NOW,
    )
    expect(res.status).toBe(204)
    expect(calls).toHaveLength(1)
    expect(calls[0].sql).toContain("INSERT INTO daily_counts")
    expect(calls[0].sql).toContain("ON CONFLICT (day, event, key) DO UPDATE SET count = MIN(count + ?5, ?4) WHERE count < ?4")
    // A browser count always adds exactly one; only Worker callers pass a larger n.
    expect(calls[0].args).toEqual(["2026-12-14", "quiz_start", "sy0-701:exam", COUNT_LIMITS.perRowDaily, 1])
    const stored = JSON.stringify(calls[0].args)
    for (const secret of ["203.0.113.9", "test-agent", "abc"]) expect(stored).not.toContain(secret)
  })

  it("refuses other methods, other origins and anything outside the lists, without writing", async () => {
    const { env, calls } = fakeDb()
    const get = new Request("https://cert900.com/api/count", { headers: { Origin: "https://cert900.com" } })
    expect((await handleCount(get, env, NOW)).status).toBe(405)
    const valid = JSON.stringify({ event: "assistant_open", key: "launcher" })
    expect((await handleCount(post(valid, {}), env, NOW)).status).toBe(403)
    expect((await handleCount(post(valid, { Origin: "https://evil.example" }), env, NOW)).status).toBe(403)
    expect((await handleCount(post("{nope"), env, NOW)).status).toBe(400)
    expect((await handleCount(post("null"), env, NOW)).status).toBe(400)
    expect((await handleCount(post(JSON.stringify({ event: "page_view", key: "/" })), env, NOW)).status).toBe(400)
    expect((await handleCount(post(JSON.stringify({ event: "assistant_open", key: "x".repeat(300) })), env, NOW)).status).toBe(413)
    expect(calls).toHaveLength(0)
  })

  /** Deploying before the table exists, or a D1 hiccup, must never surface on a page. */
  it("answers 204 when the write fails", async () => {
    const { env } = fakeDb({ fail: true })
    const res = await handleCount(post(JSON.stringify({ event: "partner_click", key: "measureup:guide" })), env, NOW)
    expect(res.status).toBe(204)
  })

  it("accepts loopback origins only in local development", async () => {
    const body = JSON.stringify({ event: "assistant_open", key: "hint" })
    const local = fakeDb()
    local.env.BETTER_AUTH_URL = "http://localhost:4181"
    expect((await handleCount(post(body, { Origin: "http://127.0.0.1:4181" }), local.env, NOW)).status).toBe(204)
    const prod = fakeDb()
    expect((await handleCount(post(body, { Origin: "http://127.0.0.1:4181" }), prod.env, NOW)).status).toBe(403)
  })
})

describe("owner totals", () => {
  it("reads the last 14 UTC days", async () => {
    const rows = [{ day: "2026-12-14", event: "quiz_start", key: "sy0-701:exam", count: 3 }]
    const { env, calls } = fakeDb({ rows })
    const out = await countsSince(env, 14, NOW)
    expect(out).toEqual({ since: "2026-12-01", rows })
    expect(calls[0].args).toEqual(["2026-12-01"])
    expect(utcDay(Date.UTC(2026, 0, 1, 0, 0))).toBe("2026-01-01")
  })
})
