// Weekly study plan reminders.
//
// Opt-in from the plan screens, for signed-in accounts with a verified email.
// The plan itself is never stored here: at send time the Worker reads the
// progress the account already syncs and runs the same buildPlan the plan
// screen runs, so the email and the page always agree. A plan_reminders row
// exists only while reminders are on (see worker/schema.sql).
import { createAuth, type Env } from "./auth"
import { mailEnabled, sendBatch } from "./mail"
import { originAllowed } from "./chat"
import { addCount } from "./counts"
import { postalAddress } from "./newsletter"
import { EXAM_META } from "../src/data/meta"
import { buildPlan } from "../src/lib/plan"
import { dateToDay, dayNumber, type ExamProgress } from "../src/lib/progress-model"
import { REMINDER_SOURCES, type ReminderSource } from "../src/lib/count-events"

const SITE = "https://cert900.com"

/**
 * Emails one daily run may send, newsletter included.
 *
 * Resend's free tier allows 100 a day. The newsletter goes first and reminders
 * get what is left, minus a few for sign-in and password-reset mail. A reminder
 * that does not fit goes the next day, because "due" means a week or more since
 * the last one.
 */
export const MAIL_DAILY_BUDGET = 95

/** A week, less half a day, so a cron that fires a few minutes early still counts. */
export const REMINDER_INTERVAL_MS = 6.5 * 86_400_000

/** One email covers at most this many plans, soonest exam first. */
const MAX_PLANS = 3

type SessionUser = { id: string; emailVerified: boolean }
export type GetUser = (req: Request, env: Env) => Promise<SessionUser | null>

const sessionUser: GetUser = async (req, env) => {
  const session = await createAuth(env).api.getSession({ headers: req.headers })
  return session ? { id: session.user.id, emailVerified: Boolean(session.user.emailVerified) } : null
}

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  })
}

/**
 * GET  /api/plan-reminders -> { enabled, verified, available }
 * PUT  /api/plan-reminders { enabled: boolean, from?: "plan" | "plans" }
 *
 * Turning reminders on needs a verified address: the email goes to the account
 * address, and an unverified one may belong to someone else.
 */
export async function handleReminders(req: Request, env: Env, getUser: GetUser = sessionUser): Promise<Response> {
  if (req.method !== "GET" && req.method !== "PUT") return json({ error: "method not allowed" }, 405)
  if (req.method === "PUT" && !originAllowed(req, env)) return json({ error: "forbidden" }, 403)
  const user = await getUser(req, env)
  if (!user) return json({ error: "unauthorized" }, 401)

  if (req.method === "GET") {
    const row = await env.DB.prepare("SELECT 1 AS on_ FROM plan_reminders WHERE user_id = ?")
      .bind(user.id)
      .first<{ on_: number }>()
    return json({ enabled: Boolean(row), verified: user.emailVerified, available: mailEnabled(env) })
  }

  let body: { enabled?: unknown; from?: unknown }
  try {
    body = await req.json()
  } catch {
    return json({ error: "bad json" }, 400)
  }
  if (typeof body?.enabled !== "boolean") return json({ error: "bad payload" }, 400)

  if (!body.enabled) {
    await env.DB.prepare("DELETE FROM plan_reminders WHERE user_id = ?").bind(user.id).run()
    return json({ enabled: false })
  }
  if (!mailEnabled(env)) return json({ error: "email is not available" }, 503)
  if (!user.emailVerified) return json({ error: "verify your email first" }, 403)

  const now = Date.now()
  const res = await env.DB.prepare(
    "INSERT INTO plan_reminders (user_id, token, enabled_at) VALUES (?, ?, ?) ON CONFLICT (user_id) DO NOTHING",
  )
    .bind(user.id, crypto.randomUUID(), now)
    .run()
  // Counted once per turn-on, by screen, never per repeated click.
  if (res.meta?.changes) {
    const from: ReminderSource = REMINDER_SOURCES.includes(body.from as ReminderSource) ? (body.from as ReminderSource) : "plan"
    await addCount(env, "reminder_optin", from, now)
  }
  return json({ enabled: true })
}

/**
 * GET|POST /api/plan-reminders/off?t=<token>: the link in every reminder.
 *
 * Works without a session, because a reader on a phone mail app is rarely
 * signed in there. The token only switches off the reminders it was issued for.
 * One-click POST (List-Unsubscribe-Post) gets a bare 200; a click gets the plans
 * page with a short message.
 */
export async function handleRemindersOff(req: Request, env: Env): Promise<Response> {
  if (req.method !== "GET" && req.method !== "POST") return json({ error: "method not allowed" }, 405)
  const token = new URL(req.url).searchParams.get("t")
  if (!token || token.length > 64) {
    return req.method === "POST" ? json({ error: "bad link" }, 400) : Response.redirect(`${SITE}/plan?nl=badlink`, 302)
  }
  await env.DB.prepare("DELETE FROM plan_reminders WHERE token = ?").bind(token).run()
  return req.method === "POST" ? json({ ok: true }) : Response.redirect(`${SITE}/plan?nl=reminders-off`, 302)
}

export interface ReminderPlan {
  examId: string
  title: string
  code: string
  daysLeft: number | null
  focus: string[]
  weeklyQ: number
  sim: boolean
}

/**
 * The plans worth a reminder, from one account's synced progress rows.
 *
 * A row counts when it has an exam date or a started plan, the same rule as the
 * plans page (activePlans). A date that is today or already past has nothing
 * left to plan, so it is left out rather than nagged about. Inside the last week
 * the email shows the plan's final week, which is what the plan page leads with
 * by then.
 */
export function reminderPlans(rows: { exam_id: string; data: string }[], today: number): ReminderPlan[] {
  const out: ReminderPlan[] = []
  for (const r of rows) {
    const meta = EXAM_META[r.exam_id]
    if (!meta) continue
    let p: ExamProgress
    try {
      p = JSON.parse(r.data)
    } catch {
      continue
    }
    if (!p || typeof p !== "object" || !(p.examDate || p.planStartedOn)) continue
    if (p.examDate) {
      const day = dateToDay(p.examDate)
      if (!Number.isFinite(day) || day <= today) continue
    }
    try {
      const plan = buildPlan(meta, { ...p, topics: p.topics ?? {}, seen: p.seen ?? {}, exams: p.exams ?? [] }, today)
      const finalWeek = plan.daysLeft !== null && plan.daysLeft <= 7
      const week = finalWeek ? plan.schedule[plan.schedule.length - 1] : plan.schedule[0]
      out.push({
        examId: r.exam_id,
        title: `${meta.cert} ${meta.name}`,
        code: meta.code.toUpperCase(),
        daysLeft: plan.daysLeft,
        focus: week.focus,
        weeklyQ: plan.weeklyQ,
        sim: week.sim,
      })
    } catch {
      /* a malformed blob skips that exam, never the whole email */
    }
  }
  const rank = (d: number | null) => (d === null ? Number.POSITIVE_INFINITY : d)
  return out.sort((a, b) => rank(a.daysLeft) - rank(b.daysLeft)).slice(0, MAX_PLANS)
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")

function countdown(daysLeft: number | null): string {
  if (daysLeft === null) return "No exam date set"
  return daysLeft === 1 ? "1 day to your exam" : `${daysLeft} days to your exam`
}

function workload(p: ReminderPlan): string {
  return `About ${p.weeklyQ} questions${p.sim ? ", with a timed exam to close the week" : ""}.`
}

const planLink = (examId: string) =>
  `${SITE}/exam/${examId}/plan?utm_source=email&utm_medium=reminder&utm_campaign=plan`

/** The weekly email. Pure, so the tests read exactly what a reader gets. */
export function composeReminder(
  plans: ReminderPlan[],
  offUrl: string,
  address = "",
): { subject: string; html: string; text: string } {
  const subject = plans.length === 1 ? `Your ${plans[0].code} study plan this week` : "Your study plans this week"
  const intro = "This week's plan, from your exam date and the practice synced to your account."
  const why = "You get this email because you turned on weekly reminders in your cert900 study plan."

  const blocks = plans
    .map(
      (p) => `
    <div style="margin:0 0 24px;padding:0 0 24px;border-bottom:1px solid #e2e8f0">
      <p style="margin:0 0 8px;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#94a3b8">${esc(p.title)} · ${esc(p.code)}</p>
      <p style="margin:0 0 12px;font-size:18px;line-height:1.4;font-weight:700">${esc(countdown(p.daysLeft))}</p>
      <p style="margin:0 0 2px;font-size:13px;line-height:1.6;color:#64748b">This week's focus</p>
      <p style="margin:0 0 10px;font-size:15px;line-height:1.6;font-weight:600;color:#151b29">${p.focus.map(esc).join("<br>")}</p>
      <p style="margin:0 0 16px;font-size:15px;line-height:1.6;color:#334155">${esc(workload(p))}</p>
      <a href="${planLink(p.examId)}" style="display:inline-block;background:#f2b27c;color:#151b29;font-weight:600;font-size:15px;text-decoration:none;padding:12px 20px;border-radius:8px">Open your plan</a>
    </div>`,
    )
    .join("")

  const html = `<!doctype html>
<html><body style="margin:0;padding:24px;background:#f8fafc;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;color:#151b29">
  <div style="max-width:520px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;padding:32px">
    <p style="margin:0 0 24px;font-weight:700;font-size:18px;letter-spacing:-0.01em">cert900</p>
    <p style="margin:0 0 24px;font-size:15px;line-height:1.6;color:#475569">${esc(intro)}</p>${blocks}
    <p style="margin:0;font-size:12px;line-height:1.6;color:#94a3b8">
      ${esc(why)}<br><a href="${offUrl}" style="color:#94a3b8">Turn off reminders</a>${address ? `<br>${esc(address).replace(/\n/g, "<br>")}` : ""}
    </p>
  </div>
</body></html>`

  const textBlocks = plans
    .map((p) => `${p.title} · ${p.code}\n${countdown(p.daysLeft)}\nThis week's focus: ${p.focus.join("; ")}.\n${workload(p)}\nOpen your plan: ${planLink(p.examId)}`)
    .join("\n\n")
  const text = `${intro}\n\n${textBlocks}\n\n${why}\nTurn off reminders: ${offUrl}${address ? `\n${address}` : ""}`
  return { subject, html, text }
}

/**
 * The weekly send, run from the daily cron after the newsletter.
 *
 * Each account is due a week after its last reminder (or on the first run after
 * turning reminders on), so sends spread across the week instead of piling onto
 * one day. Accounts with nothing left to plan are marked as handled too, so they
 * do not hold a place in the queue every day. If the whole send fails, nothing
 * is marked and the same accounts are tried the next day.
 */
export async function planReminders(env: Env, alreadySent: number, now = Date.now()): Promise<void> {
  if (!mailEnabled(env)) return
  const budget = Math.max(0, MAIL_DAILY_BUDGET - alreadySent)
  if (budget === 0) {
    console.log("reminders: no mail left in today's budget")
    return
  }

  const due = await env.DB.prepare(
    `SELECT r.user_id, r.token, u.email FROM plan_reminders r JOIN "user" u ON u.id = r.user_id
      WHERE u.emailVerified = 1 AND (r.last_sent_at IS NULL OR r.last_sent_at < ?1)
      ORDER BY COALESCE(r.last_sent_at, 0), r.enabled_at LIMIT ?2`,
  )
    .bind(now - REMINDER_INTERVAL_MS, budget)
    .all<{ user_id: string; token: string; email: string }>()
  if (due.results.length === 0) return

  const ids = due.results.map((r) => r.user_id)
  const rows = await env.DB.prepare(
    `SELECT user_id, exam_id, data FROM progress
      WHERE user_id IN (SELECT value FROM json_each(?1))
        AND (data LIKE '%"examDate"%' OR data LIKE '%"planStartedOn"%')`,
  )
    .bind(JSON.stringify(ids))
    .all<{ user_id: string; exam_id: string; data: string }>()
  const byUser = new Map<string, { exam_id: string; data: string }[]>()
  for (const r of rows.results) byUser.set(r.user_id, [...(byUser.get(r.user_id) ?? []), r])

  const today = dayNumber(now)
  const address = postalAddress(env)
  const messages = []
  for (const u of due.results) {
    const plans = reminderPlans(byUser.get(u.user_id) ?? [], today)
    if (plans.length === 0) continue
    const off = `${SITE}/api/plan-reminders/off?t=${encodeURIComponent(u.token)}`
    messages.push({
      to: u.email,
      ...composeReminder(plans, off, address),
      headers: { "List-Unsubscribe": `<${off}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" },
    })
  }

  if (messages.length > 0) {
    const { sent, failed } = await sendBatch(env, messages)
    if (sent === 0) {
      console.log(`reminders: all ${failed} failed, retrying tomorrow`)
      return
    }
    await addCount(env, "reminder_sent", "weekly", now, sent)
  }
  await env.DB.prepare("UPDATE plan_reminders SET last_sent_at = ?1 WHERE user_id IN (SELECT value FROM json_each(?2))")
    .bind(now, JSON.stringify(ids))
    .run()
  console.log(`reminders: ${messages.length} emails for ${ids.length} due accounts`)
}
