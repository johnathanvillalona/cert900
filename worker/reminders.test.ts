import { describe, expect, it } from "vitest"
import type { Env } from "./auth"
import {
  MAIL_DAILY_BUDGET,
  REMINDER_INTERVAL_MS,
  composeReminder,
  handleReminders,
  handleRemindersOff,
  planReminders,
  reminderPlans,
  type GetUser,
  type ReminderPlan,
} from "./reminders"
import { EXAM_META } from "../src/data/meta"
import { dayNumber } from "../src/lib/progress-model"

const NOW = Date.UTC(2026, 11, 14, 14, 30)
const TODAY = dayNumber(NOW)
const iso = (offset: number) => new Date((TODAY + offset) * 86_400_000).toISOString().slice(0, 10)
const blob = (extra: Record<string, unknown>) => JSON.stringify({ topics: {}, exams: [], seen: {}, ...extra })

/** The two domains a fresh plan starts with: highest exam weight first, same stable order buildPlan uses. */
function firstWeek(examId: string): string[] {
  const m = EXAM_META[examId]
  return Object.keys(m.domains)
    .map(Number)
    .map((d) => ({ name: m.domains[d], w: m.examSplit[d] ?? 0 }))
    .sort((a, b) => b.w - a.w)
    .slice(0, 2)
    .map((d) => d.name)
}

describe("which plans a reminder covers", () => {
  it("summarizes this week of a dated plan the way the plan screen does", () => {
    const [plan] = reminderPlans([{ exam_id: "sy0-701", data: blob({ examDate: iso(30) }) }], TODAY)
    expect(plan).toMatchObject({ examId: "sy0-701", title: "CompTIA Security+", code: "SY0-701", daysLeft: 30, sim: false })
    expect(plan.focus).toEqual(firstWeek("sy0-701"))
    expect(plan.weeklyQ).toBeGreaterThanOrEqual(40)
  })

  it("leaves out past and same-day exams, unknown exams, rows without a plan and broken rows", () => {
    const rows = [
      { exam_id: "sy0-701", data: blob({ examDate: iso(-3) }) },
      { exam_id: "n10-009", data: blob({ examDate: iso(0) }) },
      { exam_id: "not-an-exam", data: blob({ examDate: iso(20) }) },
      { exam_id: "220-1201", data: blob({}) },
      { exam_id: "clf-c02", data: "{not json" },
      { exam_id: "az-900", data: blob({ examDate: "someday" }) },
    ]
    expect(reminderPlans(rows, TODAY)).toEqual([])
  })

  it("puts the soonest exam first, dateless plans last, and stops at three", () => {
    const rows = [
      { exam_id: "clf-c02", data: blob({ planStartedOn: iso(-10) }) },
      { exam_id: "sy0-701", data: blob({ examDate: iso(40) }) },
      { exam_id: "220-1201", data: blob({ examDate: iso(12) }) },
      { exam_id: "n10-009", data: blob({ examDate: iso(60) }) },
    ]
    const plans = reminderPlans(rows, TODAY)
    expect(plans.map((p) => p.examId)).toEqual(["220-1201", "sy0-701", "n10-009"])
    const dateless = reminderPlans([rows[0]], TODAY)
    expect(dateless[0].daysLeft).toBeNull()
  })

  it("switches to the final week once the exam is a week or less away", () => {
    const [plan] = reminderPlans([{ exam_id: "sy0-701", data: blob({ examDate: iso(5) }) }], TODAY)
    expect(plan.daysLeft).toBe(5)
    expect(plan.focus).toEqual(["Review queue, weak topics, and PBQs"])
    expect(plan.sim).toBe(true)
  })

  it("tolerates older blobs that lack seen or exams", () => {
    const data = JSON.stringify({ topics: {}, examDate: iso(21) })
    expect(reminderPlans([{ exam_id: "sy0-701", data }], TODAY)).toHaveLength(1)
  })
})

describe("the weekly email", () => {
  const off = "https://cert900.com/api/plan-reminders/off?t=tok-1"
  const one: ReminderPlan = {
    examId: "sy0-701",
    title: "CompTIA Security+",
    code: "SY0-701",
    daysLeft: 30,
    focus: ["4.0 Security Operations", "2.0 Threats, Vulnerabilities, and Mitigations"],
    weeklyQ: 75,
    sim: false,
  }

  it("names the exam, the countdown, this week's focus and the workload in both bodies", () => {
    const mail = composeReminder([one], off)
    expect(mail.subject).toBe("Your SY0-701 study plan this week")
    for (const body of [mail.html, mail.text]) {
      expect(body).toContain("30 days to your exam")
      expect(body).toContain("About 75 questions.")
      expect(body).toContain("https://cert900.com/exam/sy0-701/plan?utm_source=email&utm_medium=reminder&utm_campaign=plan")
      // The way out is in BOTH bodies: a text-only reader must not be left with "report spam".
      expect(body).toContain(off)
    }
    expect(mail.html).toContain("4.0 Security Operations<br>2.0 Threats, Vulnerabilities, and Mitigations")
    expect(mail.text).toContain("This week's focus: 4.0 Security Operations; 2.0 Threats, Vulnerabilities, and Mitigations.")
    expect(mail.html).not.toContain("—")
    expect(mail.text).not.toContain("—")
  })

  it("covers several plans under one subject, and says when there is no date", () => {
    const mail = composeReminder([one, { ...one, examId: "clf-c02", title: "AWS Certified Cloud Practitioner", code: "CLF-C02", daysLeft: null, sim: true }], off)
    expect(mail.subject).toBe("Your study plans this week")
    expect(mail.text).toContain("No exam date set")
    expect(mail.text).toContain("with a timed exam to close the week")
    expect(mail.text.match(/Open your plan:/g)).toHaveLength(2)
  })

  it("escapes markup and prints the postal address when it is set", () => {
    const mail = composeReminder([{ ...one, focus: ["<b>Ports</b> & protocols"] }], off, "PO Box 100\nSpringfield")
    expect(mail.html).toContain("&lt;b&gt;Ports&lt;/b&gt; &amp; protocols")
    expect(mail.html).toContain("PO Box 100<br>Springfield")
    expect(mail.text.endsWith(`Turn off reminders: ${off}\nPO Box 100\nSpringfield`)).toBe(true)
  })

  it("says one day, not one days", () => {
    expect(composeReminder([{ ...one, daysLeft: 1 }], off).text).toContain("1 day to your exam")
  })
})

type Call = { sql: string; args: unknown[] }

/** A D1 stand-in: records statements and answers the reminder queries from fixtures. */
function fakeEnv({
  mail = true,
  enabled = false,
  changes = 1,
  due = [] as { user_id: string; token: string; email: string }[],
  progress = [] as { user_id: string; exam_id: string; data: string }[],
  failSend = false,
} = {}) {
  const calls: Call[] = []
  const sent: { to: string; subject: string; text: string }[] = []
  const statement = (sql: string, args: unknown[]) => ({
    first: async () => (sql.startsWith("SELECT 1") && enabled ? { on_: 1 } : null),
    all: async () => ({ results: sql.includes("FROM plan_reminders r") ? due : sql.includes("FROM progress") ? progress : [] }),
    run: async () => {
      calls.push({ sql, args })
      return { meta: { changes } }
    },
  })
  const DB = {
    prepare(sql: string) {
      return {
        bind(...args: unknown[]) {
          if (!sql.startsWith("INSERT") && !sql.startsWith("DELETE") && !sql.startsWith("UPDATE")) calls.push({ sql, args })
          return statement(sql, args)
        },
      }
    },
  }
  const env = {
    DB,
    BETTER_AUTH_URL: "https://cert900.com",
    ...(mail
      ? {
          AUTH_EMAIL_FROM: "hello@cert900.com",
          EMAIL: {
            send: async (m: { to: string; subject: string; text: string }) => {
              if (failSend) throw new Error("down")
              sent.push(m)
            },
          },
        }
      : {}),
  } as unknown as Env
  const counted = () => calls.filter((c) => c.sql.includes("daily_counts")).map((c) => `${c.args[1]}:${c.args[2]}:${c.args[4]}`)
  return { env, calls, sent, counted }
}

const verified: GetUser = async () => ({ id: "user-1", emailVerified: true })
const unverified: GetUser = async () => ({ id: "user-2", emailVerified: false })
const signedOut: GetUser = async () => null
const api = (method: string, body?: unknown, origin = "https://cert900.com") =>
  new Request("https://cert900.com/api/plan-reminders", {
    method,
    headers: { "Content-Type": "application/json", Origin: origin },
    body: body === undefined ? undefined : JSON.stringify(body),
  })

describe("turning reminders on and off from the app", () => {
  it("reports the current setting to a signed-in reader", async () => {
    const { env } = fakeEnv({ enabled: true })
    const res = await handleReminders(api("GET"), env, verified)
    expect(await res.json()).toEqual({ enabled: true, verified: true, available: true })
    expect(res.headers.get("cache-control")).toBe("no-store")
  })

  it("turns on for a verified account and counts the screen once", async () => {
    const { env, calls, counted } = fakeEnv()
    const res = await handleReminders(api("PUT", { enabled: true, from: "plans" }), env, verified)
    expect(await res.json()).toEqual({ enabled: true })
    const insert = calls.find((c) => c.sql.startsWith("INSERT INTO plan_reminders"))
    expect(insert?.args[0]).toBe("user-1")
    expect(insert?.args[1]).toMatch(/^[0-9a-f-]{36}$/)
    expect(counted()).toEqual(["reminder_optin:plans:1"])
  })

  it("does not count again when reminders were already on", async () => {
    const { env, counted } = fakeEnv({ changes: 0 })
    await handleReminders(api("PUT", { enabled: true, from: "plan" }), env, verified)
    expect(counted()).toEqual([])
  })

  it("turns off by deleting the row", async () => {
    const { env, calls } = fakeEnv()
    const res = await handleReminders(api("PUT", { enabled: false }), env, unverified)
    expect(await res.json()).toEqual({ enabled: false })
    expect(calls.some((c) => c.sql === "DELETE FROM plan_reminders WHERE user_id = ?" && c.args[0] === "user-2")).toBe(true)
  })

  it("refuses unverified addresses, signed-out readers, other sites, bad bodies and other methods", async () => {
    expect((await handleReminders(api("PUT", { enabled: true }), fakeEnv().env, unverified)).status).toBe(403)
    expect((await handleReminders(api("GET"), fakeEnv().env, signedOut)).status).toBe(401)
    expect((await handleReminders(api("PUT", { enabled: true }, "https://evil.example"), fakeEnv().env, verified)).status).toBe(403)
    expect((await handleReminders(api("PUT", { enabled: "yes" }), fakeEnv().env, verified)).status).toBe(400)
    expect((await handleReminders(api("POST", { enabled: true }), fakeEnv().env, verified)).status).toBe(405)
    expect((await handleReminders(api("PUT", { enabled: true }), fakeEnv({ mail: false }).env, verified)).status).toBe(503)
  })
})

describe("the turn-off link in each reminder", () => {
  const link = (method: string, t = "tok-1") => new Request(`https://cert900.com/api/plan-reminders/off?t=${t}`, { method })

  it("turns reminders off on a click and lands on the plans page with a message", async () => {
    const { env, calls } = fakeEnv()
    const res = await handleRemindersOff(link("GET"), env)
    expect(res.status).toBe(302)
    expect(res.headers.get("location")).toBe("https://cert900.com/plan?nl=reminders-off")
    expect(calls).toContainEqual({ sql: "DELETE FROM plan_reminders WHERE token = ?", args: ["tok-1"] })
  })

  it("answers a one-click POST with a bare 200, and a missing token with an error", async () => {
    expect((await handleRemindersOff(link("POST"), fakeEnv().env)).status).toBe(200)
    expect((await handleRemindersOff(new Request("https://cert900.com/api/plan-reminders/off", { method: "POST" }), fakeEnv().env)).status).toBe(400)
    const res = await handleRemindersOff(new Request("https://cert900.com/api/plan-reminders/off"), fakeEnv().env)
    expect(res.headers.get("location")).toBe("https://cert900.com/plan?nl=badlink")
  })
})

describe("the daily reminder run", () => {
  const due = [
    { user_id: "u1", token: "t1", email: "one@example.com" },
    { user_id: "u2", token: "t2", email: "two@example.com" },
  ]
  const progress = [
    { user_id: "u1", exam_id: "sy0-701", data: blob({ examDate: iso(30) }) },
    { user_id: "u2", exam_id: "sy0-701", data: blob({ examDate: iso(-2) }) },
  ]

  it("emails accounts with a plan, marks every due account, and counts what was sent", async () => {
    const { env, calls, sent, counted } = fakeEnv({ due, progress })
    await planReminders(env, 5, NOW)
    expect(sent.map((m) => m.to)).toEqual(["one@example.com"])
    expect(sent[0].text).toContain("https://cert900.com/api/plan-reminders/off?t=t1")
    const dueQuery = calls.find((c) => c.sql.includes("FROM plan_reminders r"))
    expect(dueQuery?.args).toEqual([NOW - REMINDER_INTERVAL_MS, MAIL_DAILY_BUDGET - 5])
    const update = calls.find((c) => c.sql.startsWith("UPDATE plan_reminders"))
    expect(update?.args).toEqual([NOW, JSON.stringify(["u1", "u2"])])
    expect(counted()).toEqual(["reminder_sent:weekly:1"])
  })

  it("sends nothing when the newsletter used up the day's mail", async () => {
    const { env, calls, sent } = fakeEnv({ due, progress })
    await planReminders(env, MAIL_DAILY_BUDGET, NOW)
    expect(sent).toEqual([])
    expect(calls).toEqual([])
  })

  it("leaves everyone due for tomorrow when every send fails", async () => {
    const { env, calls } = fakeEnv({ due, progress, failSend: true })
    await planReminders(env, 0, NOW)
    expect(calls.some((c) => c.sql.startsWith("UPDATE plan_reminders"))).toBe(false)
  })

  it("does nothing without a mail transport", async () => {
    const { env, calls } = fakeEnv({ mail: false, due, progress })
    await planReminders(env, 0, NOW)
    expect(calls).toEqual([])
  })
})
