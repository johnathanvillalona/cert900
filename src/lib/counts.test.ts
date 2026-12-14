import { afterEach, describe, expect, it, vi } from "vitest"
import { EXAM_IDS } from "../data/exam-ids"
import { AFFILIATE } from "./site"
import { COUNT_EVENTS, partnerFor, validCount } from "./count-events"
import { countEvent } from "./counts"
import { keyLabel, summarizeCounts } from "@/components/SiteActivity"

describe("count event lists", () => {
  it("accepts what the app sends", () => {
    for (const id of EXAM_IDS) {
      for (const mode of ["exam", "practice", "pbq"]) {
        expect(validCount("quiz_start", `${id}:${mode}`), `${id}:${mode}`).toBe(true)
        expect(validCount("quiz_finish", `${id}:${mode}`)).toBe(true)
      }
    }
    for (const source of ["launcher", "hint", "question"]) expect(validCount("assistant_open", source)).toBe(true)
    for (const partner of ["measureup", "tutorialsdojo", "pearson", "amazon"]) {
      expect(validCount("partner_click", `${partner}:guide`)).toBe(true)
      expect(validCount("partner_click", `${partner}:results`)).toBe(true)
    }
  })

  /** Only known rows can ever exist, so a total can never carry free text. */
  it("rejects anything outside the fixed lists", () => {
    const bad: [unknown, unknown][] = [
      ["quiz_start", "sy0-701"],
      ["quiz_start", "sy0-701:exam:extra"],
      ["quiz_start", "SY0-701:exam"],
      ["quiz_start", "nope:exam"],
      ["quiz_start", "sy0-701:speedrun"],
      ["assistant_open", "launcher:x"],
      ["assistant_open", "someone@example.com"],
      ["partner_click", "measureup"],
      ["partner_click", "boson:guide"],
      ["partner_click", "measureup:footer"],
      ["page_view", "launcher"],
      ["__proto__", "launcher"],
      ["partner_click", "constructor:guide"],
      ["quiz_start", 1],
      [null, "launcher"],
      ["assistant_open", "a".repeat(41)],
    ]
    for (const [event, key] of bad) expect(validCount(event, key), `${String(event)} ${String(key)}`).toBe(false)
    // newsletter_signup is a known event, but only the Worker writes it, so the browser endpoint refuses every key.
    for (const key of ["landing", "results", "guide"]) expect(validCount("newsletter_signup", key)).toBe(false)
    // Same for the plan reminder rows (worker/reminders.ts).
    for (const key of ["plan", "plans"]) expect(validCount("reminder_optin", key)).toBe(false)
    expect(validCount("reminder_sent", "weekly")).toBe(false)
    expect(COUNT_EVENTS).toEqual([
      "quiz_start",
      "quiz_finish",
      "assistant_open",
      "partner_click",
      "newsletter_signup",
      "reminder_optin",
      "reminder_sent",
    ])
  })

  it("maps partner links to programs by host, and nothing else", () => {
    expect(partnerFor("https://www.measureup.com/sy0-701.html#u276")).toBe("measureup")
    expect(partnerFor("https://portal.tutorialsdojo.com/courses/x/ref/1")).toBe("tutorialsdojo")
    expect(partnerFor("https://click.linksynergy.com/deeplink?id=x")).toBe("pearson")
    expect(partnerFor("https://www.amazon.com/s?k=x")).toBe("amazon")
    expect(partnerFor("https://notmeasureup.com/")).toBeNull()
    expect(partnerFor("https://measureup.com.example.net/")).toBeNull()
    expect(partnerFor("https://www.youtube.com/watch?v=1")).toBeNull()
    expect(partnerFor("not a url")).toBeNull()
  })

  /** A new affiliate program added to site.ts without a host here would go uncounted. */
  it("counts every configured affiliate link", () => {
    const urls = [AFFILIATE.measureUp, AFFILIATE.tutorialsDojo, AFFILIATE.pearson].flatMap((m) => Object.values(m)).filter(Boolean)
    expect(urls.length).toBeGreaterThan(0)
    for (const url of urls) expect(partnerFor(url), url).not.toBeNull()
  })
})

describe("countEvent", () => {
  afterEach(() => vi.unstubAllGlobals())

  it("posts the event and key only, without cookies, and never throws", async () => {
    const fetch = vi.fn().mockResolvedValue(new Response(null, { status: 204 }))
    vi.stubGlobal("fetch", fetch)
    countEvent("quiz_start", "sy0-701:exam")
    expect(fetch).toHaveBeenCalledTimes(1)
    const [url, init] = fetch.mock.calls[0]
    expect(url).toBe("/api/count")
    expect(init).toMatchObject({ method: "POST", credentials: "omit", keepalive: true })
    expect(JSON.parse(init.body)).toEqual({ event: "quiz_start", key: "sy0-701:exam" })

    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")))
    expect(() => countEvent("assistant_open", "launcher")).not.toThrow()
    vi.stubGlobal("fetch", vi.fn(() => { throw new Error("blocked") }))
    expect(() => countEvent("assistant_open", "launcher")).not.toThrow()
  })

  it("sends nothing for a key outside the lists", () => {
    const fetch = vi.fn()
    vi.stubGlobal("fetch", fetch)
    countEvent("quiz_start", "not-an-exam:exam")
    expect(fetch).not.toHaveBeenCalled()
  })
})

describe("site activity summary", () => {
  it("fills every day of the period, newest first, and ranks keys", () => {
    const rows = [
      { day: "2026-12-14", event: "quiz_start", key: "sy0-701:exam", count: 5 },
      { day: "2026-12-14", event: "quiz_start", key: "220-1201:practice", count: 2 },
      { day: "2026-12-12", event: "quiz_start", key: "220-1201:practice", count: 7 },
      { day: "2026-12-12", event: "partner_click", key: "measureup:guide", count: 1 },
      { day: "2026-11-01", event: "assistant_open", key: "launcher", count: 9 },
    ]
    const s = summarizeCounts(rows, "2026-12-11", "2026-12-14")
    expect(s.days.map((d) => d.day)).toEqual(["2026-12-14", "2026-12-13", "2026-12-12", "2026-12-11"])
    expect(s.days[0].totals).toEqual({
      quiz_start: 7,
      quiz_finish: 0,
      assistant_open: 0,
      partner_click: 0,
      newsletter_signup: 0,
      reminder_optin: 0,
      reminder_sent: 0,
    })
    expect(s.days[1].totals.quiz_start).toBe(0)
    expect(s.days[2].totals).toMatchObject({ quiz_start: 7, partner_click: 1 })
    const starts = s.top.find((t) => t.event === "quiz_start")!
    expect(starts.keys.map((k) => [k.key, k.total])).toEqual([["220-1201:practice", 9], ["sy0-701:exam", 5]])
  })

  it("labels keys for people", () => {
    expect(keyLabel("quiz_start", "sy0-701:exam")).toBe("SY0-701 exam")
    expect(keyLabel("assistant_open", "question")).toBe("Ask about this question")
    expect(keyLabel("partner_click", "tutorialsdojo:results")).toBe("Tutorials Dojo, results")
  })
})
