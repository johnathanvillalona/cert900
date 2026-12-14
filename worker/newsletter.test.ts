import { describe, it, expect } from "vitest"
import { composeNewsletter, handleSubscribe, isValidEmail, postalAddress, returnPath } from "./newsletter"
import type { Env } from "./auth"

const q = {
  code: "SY0-701",
  cert: "Security+",
  vendor: "comptia",
  stem: "A technician needs to verify a downloaded file has not been altered. Which tool fits?",
  options: ["sha256sum", "netstat", "chmod", "traceroute"],
}

describe("email validation", () => {
  it("accepts ordinary addresses", () => {
    for (const e of ["a@b.co", "first.last+tag@example.com", "x_y@sub.domain.org"]) {
      expect(isValidEmail(e), e).toBe(true)
    }
  })

  /** Header-injection characters and list separators must never reach Resend. */
  it("rejects malformed input and header-injection attempts", () => {
    for (const e of [
      "",
      "nope",
      "a@b",
      "a@b.c",
      "a b@example.com",
      "a@example.com, b@example.com",
      "a@example.com;b@example.com",
      "Name <a@example.com>",
      "a@example.com\nBcc: c@example.com",
      `${"a".repeat(250)}@example.com`,
      null,
      42,
    ]) {
      expect(isValidEmail(e), JSON.stringify(e)).toBe(false)
    }
  })
})

describe("daily email", () => {
  const unsub = "https://cert900.com/api/newsletter/unsubscribe?t=tok-123"
  const mail = composeNewsletter(q, unsub)

  it("carries the question, the options and a way out", () => {
    expect(mail.subject).toContain("SY0-701")
    for (const body of [mail.html, mail.text]) {
      expect(body).toContain("sha256sum")
      expect(body).toContain("D) traceroute")
      // Unsubscribe has to be in BOTH bodies: a text-only client that cannot
      // find it has "report spam" as its only remaining exit.
      expect(body).toContain(unsub)
    }
  })

  it("keeps the answer on the site, which is the point of sending it", () => {
    expect(mail.html).toContain("utm_campaign=qotd")
    expect(mail.text).toContain("utm_campaign=qotd")
  })

  /** Question text is authored content, but it still goes through an escaper. */
  it("escapes markup in the question", () => {
    const evil = composeNewsletter(
      { ...q, stem: 'Which tag is <script>alert("x")</script>?', options: ["<b>", "&", '"', "ok"] },
      unsub,
    )
    expect(evil.html).not.toContain("<script>")
    expect(evil.html).toContain("&lt;script&gt;")
    expect(evil.html).toContain("&amp;")
  })

  /** CAN-SPAM footer: read from a Worker secret so the repository never holds it. */
  it("prints the postal address from the secret in both bodies, and nothing when it is unset", () => {
    expect(postalAddress({})).toBe("")
    expect(postalAddress({ NEWSLETTER_POSTAL_ADDRESS: "   " })).toBe("")
    const address = postalAddress({ NEWSLETTER_POSTAL_ADDRESS: " PO Box 100\r\nSpringfield & Co, ST 00000 " })
    expect(address).toBe("PO Box 100\nSpringfield & Co, ST 00000")

    const signed = composeNewsletter(q, unsub, address)
    expect(signed.html).toContain("PO Box 100<br>Springfield &amp; Co, ST 00000")
    expect(signed.text).toContain(`Unsubscribe: ${unsub}\nPO Box 100\nSpringfield & Co, ST 00000`)

    expect(mail.html).not.toContain("PO Box")
    expect(mail.text.endsWith(unsub)).toBe(true)
  })
})

type Call = { sql: string; args: unknown[] }

/** A D1 stand-in that records every statement and answers the two lookups subscribe makes. */
function fakeEnv({ existing = null as null | Record<string, unknown>, mail = true } = {}) {
  const calls: Call[] = []
  const sent: { to: string; subject: string }[] = []
  const DB = {
    prepare(sql: string) {
      return {
        bind(...args: unknown[]) {
          calls.push({ sql, args })
          return {
            first: async () => (sql.includes("COUNT(*)") ? { total: 0, mine: 0 } : existing),
            run: async () => ({ meta: { changes: 1 } }),
          }
        },
      }
    },
  }
  const env = {
    DB,
    BETTER_AUTH_URL: "https://cert900.com",
    ...(mail ? { AUTH_EMAIL_FROM: "hello@cert900.com", EMAIL: { send: async (m: { to: string; subject: string }) => { sent.push(m) } } } : {}),
  } as unknown as Env
  const counted = () => calls.filter((c) => c.sql.includes("daily_counts")).map((c) => `${c.args[1]}:${c.args[2]}`)
  return { env, calls, sent, counted }
}

const formPost = (fields: Record<string, string>, origin = "https://cert900.com") =>
  new Request("https://cert900.com/api/newsletter/subscribe", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded", Origin: origin, "CF-Connecting-IP": "203.0.113.5" },
    body: new URLSearchParams(fields).toString(),
  })
const jsonPost = (body: unknown) =>
  new Request("https://cert900.com/api/newsletter/subscribe", {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: "https://cert900.com" },
    body: JSON.stringify(body),
  })
const guide = "/comptia-security-plus-practice-test"

describe("guide signup form (no JavaScript)", () => {
  it("signs up, sends the confirmation, counts the guide placement and returns to the page", async () => {
    const { env, calls, sent, counted } = fakeEnv()
    const res = await handleSubscribe(formPost({ email: "Reader@Example.com", return: guide, nl_extra: "" }), env)
    expect(res.status).toBe(303)
    expect(res.headers.get("Location")).toBe(`${guide}#newsletter-sent`)
    expect(calls.some((c) => c.sql.startsWith("INSERT INTO subscribers") && c.args[0] === "reader@example.com")).toBe(true)
    expect(sent.map((m) => m.to)).toEqual(["reader@example.com"])
    expect(counted()).toEqual(["newsletter_signup:guide"])
  })

  it("answers a filled bot trap with the normal success page and does nothing", async () => {
    const { env, calls, sent } = fakeEnv()
    const res = await handleSubscribe(formPost({ email: "bot@example.com", return: guide, nl_extra: "http://spam.example" }), env)
    expect(res.headers.get("Location")).toBe(`${guide}#newsletter-sent`)
    expect(calls).toEqual([])
    expect(sent).toEqual([])
  })

  it("refuses a form posted from another site", async () => {
    const { env, calls } = fakeEnv()
    const res = await handleSubscribe(formPost({ email: "a@example.com", return: guide }, "https://evil.example"), env)
    expect(res.status).toBe(403)
    expect(calls).toEqual([])
  })

  it("shows the error message for a bad address or a deploy without mail", async () => {
    const bad = fakeEnv()
    expect((await handleSubscribe(formPost({ email: "nope", return: guide }), bad.env)).headers.get("Location")).toBe(`${guide}#newsletter-error`)
    const off = fakeEnv({ mail: false })
    expect((await handleSubscribe(formPost({ email: "a@example.com", return: guide }), off.env)).headers.get("Location")).toBe(`${guide}#newsletter-error`)
    expect(off.calls).toEqual([])
  })

  it("only ever sends the reader back to a path on this site", () => {
    expect(returnPath(guide)).toBe(guide)
    for (const v of ["https://evil.example/x", "//evil.example", "/a/../b", "/x?y=1", "", null, "/UPPER"]) {
      expect(returnPath(v), String(v)).toBe("/")
    }
  })
})

describe("app signup (JSON)", () => {
  it("counts the results placement, and treats anything else as the landing page", async () => {
    for (const [source, want] of [["results", "results"], [undefined, "landing"], ["guide", "landing"], ["other", "landing"]]) {
      const { env, counted } = fakeEnv()
      const res = await handleSubscribe(jsonPost({ email: "a@example.com", source }), env)
      expect(res.status).toBe(200)
      expect(counted(), String(source)).toEqual([`newsletter_signup:${want}`])
    }
  })

  it("sends nothing and counts nothing for an address that is already confirmed", async () => {
    const { env, sent, counted } = fakeEnv({ existing: { token: "t", created_at: 1, confirmed_at: 2, unsubscribed_at: null } })
    const res = await handleSubscribe(jsonPost({ email: "a@example.com", source: "results" }), env)
    expect(await res.json()).toEqual({ ok: true })
    expect(sent).toEqual([])
    expect(counted()).toEqual([])
  })
})
