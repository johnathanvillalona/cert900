import { EXAM_IDS } from "../data/exam-ids"

/**
 * The fixed event and key lists for the cookie-free daily totals, shared by the
 * browser sender (src/lib/counts.ts) and the Worker (worker/counts.ts). No DOM
 * here: the Worker type-checks without browser types.
 */
export const COUNT_PATH = "/api/count"

export const COUNT_EVENTS = [
  "quiz_start",
  "quiz_finish",
  "assistant_open",
  "partner_click",
  "newsletter_signup",
  "reminder_optin",
  "reminder_sent",
] as const
export type CountEvent = (typeof COUNT_EVENTS)[number]

const QUIZ_MODES = ["exam", "practice", "pbq"]
/** Where the assistant was opened from: the robot, its one-time hint, or "Ask about this question". */
export const ASSISTANT_SOURCES = ["launcher", "hint", "question"] as const
/** Where a partner link sits. Set with data-partner-surface on the link's container. */
export const PARTNER_SURFACES = ["guide", "results"] as const
/** Where a newsletter signup came from. Counted by the Worker when it sends a confirmation email, never by the browser. */
export const NEWSLETTER_SOURCES = ["landing", "results", "guide"] as const
export type NewsletterSource = (typeof NEWSLETTER_SOURCES)[number]
/** Which screen turned weekly plan reminders on: one exam's plan, or the plans hub. Counted by the Worker. */
export const REMINDER_SOURCES = ["plan", "plans"] as const
export type ReminderSource = (typeof REMINDER_SOURCES)[number]

/** Partner programs by link host. src/lib/counts.test.ts checks every configured affiliate link maps here. */
export const PARTNER_HOSTS: Record<string, readonly string[]> = {
  measureup: ["measureup.com"],
  tutorialsdojo: ["tutorialsdojo.com"],
  pearson: ["linksynergy.com", "informit.com"],
  amazon: ["amazon.com"],
}

const isOneOf = (value: string, list: readonly string[]) => list.includes(value)

/** True only for an event and key the counters accept. Shared by the browser and the Worker. */
export function validCount(event: unknown, key: unknown): event is CountEvent {
  if (typeof event !== "string" || typeof key !== "string" || key.length > 40) return false
  const [a, b, extra] = key.split(":")
  switch (event) {
    case "quiz_start":
    case "quiz_finish":
      return extra === undefined && EXAM_IDS.includes(a) && b !== undefined && isOneOf(b, QUIZ_MODES)
    case "assistant_open":
      return b === undefined && isOneOf(a, ASSISTANT_SOURCES)
    case "partner_click":
      return extra === undefined && Object.hasOwn(PARTNER_HOSTS, a) && b !== undefined && isOneOf(b, PARTNER_SURFACES)
    case "newsletter_signup":
    case "reminder_optin":
    case "reminder_sent":
      // Only the Worker writes these rows (worker/newsletter.ts, worker/reminders.ts), so /api/count refuses them.
      return false
    default:
      return false
  }
}

/** The partner program a link belongs to, from its host, or null for any other link. */
export function partnerFor(href: string): string | null {
  let host: string
  try {
    host = new URL(href).hostname
  } catch {
    return null
  }
  for (const [partner, hosts] of Object.entries(PARTNER_HOSTS)) {
    if (hosts.some((h) => host === h || host.endsWith(`.${h}`))) return partner
  }
  return null
}
