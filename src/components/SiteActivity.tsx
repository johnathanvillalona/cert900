import { useEffect, useState } from "react"
import { EXAM_META } from "@/data/meta"
import { Card } from "@/components/ui/card"
import type { CountEvent } from "@/lib/count-events"

export interface CountRow {
  day: string
  event: string
  key: string
  count: number
}

export const ACTIVITY_COLUMNS: { event: CountEvent; label: string }[] = [
  { event: "quiz_start", label: "Sessions started" },
  { event: "quiz_finish", label: "Sessions finished" },
  { event: "assistant_open", label: "Assistant opened" },
  { event: "partner_click", label: "Partner clicks" },
  { event: "newsletter_signup", label: "Newsletter signups" },
  { event: "reminder_optin", label: "Reminders turned on" },
  { event: "reminder_sent", label: "Reminders sent" },
]

const SOURCE_LABELS: Record<string, string> = { launcher: "Robot button", hint: "One-time hint", question: "Ask about this question" }
const PARTNER_LABELS: Record<string, string> = { measureup: "MeasureUp", tutorialsdojo: "Tutorials Dojo", pearson: "Pearson", amazon: "Amazon" }
const SURFACE_LABELS: Record<string, string> = { guide: "guide page", results: "results" }
const NEWSLETTER_LABELS: Record<string, string> = { landing: "Home page question", results: "Results", guide: "Guide page" }
const REMINDER_LABELS: Record<string, string> = { plan: "Exam plan", plans: "Plans page", weekly: "Weekly email" }

/** A readable name for a counter key, for example "SY0-701 practice" or "MeasureUp, guide page". */
export function keyLabel(event: string, key: string): string {
  const [a, b] = key.split(":")
  if (event === "quiz_start" || event === "quiz_finish") return `${EXAM_META[a]?.code.toUpperCase() ?? a} ${b}`
  if (event === "assistant_open") return SOURCE_LABELS[a] ?? a
  if (event === "partner_click") return `${PARTNER_LABELS[a] ?? a}, ${SURFACE_LABELS[b] ?? b}`
  if (event === "newsletter_signup") return NEWSLETTER_LABELS[a] ?? a
  if (event === "reminder_optin" || event === "reminder_sent") return REMINDER_LABELS[a] ?? a
  return key
}

/** One row per day from `since` to `today` (newest first, zeros included), plus per-key totals for the period. */
export function summarizeCounts(rows: CountRow[], since: string, today: string) {
  const days: string[] = []
  for (let d = new Date(`${today}T00:00:00Z`); d.toISOString().slice(0, 10) >= since; d.setUTCDate(d.getUTCDate() - 1)) {
    days.push(d.toISOString().slice(0, 10))
  }
  const byDay = new Map(days.map((d) => [d, Object.fromEntries(ACTIVITY_COLUMNS.map((c) => [c.event, 0])) as Record<string, number>]))
  const byKey = new Map<string, { event: string; key: string; total: number }>()
  for (const r of rows) {
    const day = byDay.get(r.day)
    if (day && r.event in day) day[r.event] += r.count
    const id = `${r.event} ${r.key}`
    const entry = byKey.get(id) ?? { event: r.event, key: r.key, total: 0 }
    entry.total += r.count
    byKey.set(id, entry)
  }
  const top = ACTIVITY_COLUMNS.map((c) => ({
    ...c,
    keys: [...byKey.values()].filter((k) => k.event === c.event).sort((x, y) => y.total - x.total).slice(0, 6),
  }))
  return { days: days.map((d) => ({ day: d, totals: byDay.get(d)! })), top }
}

/**
 * Owner-only view of the cookie-free daily totals (worker/counts.ts), under the
 * reports on /admin. Read-only; the numbers are UTC days.
 */
export function SiteActivity() {
  const [data, setData] = useState<{ since: string | null; rows: CountRow[] } | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let live = true
    fetch("/api/admin/counts")
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
      .then((body) => live && setData(body as { since: string | null; rows: CountRow[] }))
      .catch(() => live && setFailed(true))
    return () => {
      live = false
    }
  }, [])

  const today = new Date().toISOString().slice(0, 10)
  const summary = data?.since ? summarizeCounts(data.rows, data.since, today) : null

  return (
    <section className="mt-12" data-testid="admin-activity">
      <h2 className="font-heading text-2xl font-semibold tracking-tight">Site activity</h2>
      <p className="text-muted-foreground mt-2 max-w-lg text-sm">
        Daily totals for the last 14 days (UTC), counted without cookies. Every visitor is included, not only
        those who allow analytics.
      </p>
      {failed && <p className="mt-4 text-sm">Could not load the totals.</p>}
      {data && !summary && <p className="mt-4 text-sm">No totals yet.</p>}
      {summary && (
        <>
          <Card className="mt-4 gap-0 overflow-x-auto p-0">
            <table className="w-full text-sm tabular-nums">
              <thead>
                <tr className="border-b text-left">
                  <th className="px-4 py-2 font-medium">Day</th>
                  {ACTIVITY_COLUMNS.map((c) => (
                    <th key={c.event} className="px-4 py-2 text-right font-medium">{c.label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {summary.days.map(({ day, totals }) => (
                  <tr key={day} className="border-b last:border-0" data-testid="admin-activity-day">
                    <td className="whitespace-nowrap px-4 py-2 font-mono text-xs">{day}</td>
                    {ACTIVITY_COLUMNS.map((c) => (
                      <td key={c.event} className="px-4 py-2 text-right">{totals[c.event]}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {summary.top.map((c) => (
              <Card key={c.event} className="gap-0 p-4">
                <h3 className="text-sm font-semibold">{c.label}, 14 days</h3>
                {c.keys.length === 0 ? (
                  <p className="text-muted-foreground mt-2 text-sm">None yet.</p>
                ) : (
                  <ul className="mt-2 flex flex-col gap-1 text-sm">
                    {c.keys.map((k) => (
                      <li key={k.key} className="flex justify-between gap-3">
                        <span>{keyLabel(k.event, k.key)}</span>
                        <span className="tabular-nums">{k.total}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </Card>
            ))}
          </div>
        </>
      )}
    </section>
  )
}
