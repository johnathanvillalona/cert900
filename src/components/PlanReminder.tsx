import { useEffect, useState } from "react"
import { Mail } from "lucide-react"
import { toast } from "sonner"
import { Switch } from "@/components/ui/switch"
import { useSession } from "@/lib/auth-client"

type Setting = { enabled: boolean; verified: boolean }

/**
 * The weekly study plan email, opt-in (worker/reminders.ts).
 *
 * Signed-in accounts only: the Worker builds each email from the progress the
 * account syncs, so a plan that lives only in this browser has nothing to send.
 * Signed-out readers get one line saying so, and nothing renders at all when
 * the deploy has no mail transport.
 */
export function PlanReminder({ from, onEnable }: {
  /** Which screen this sits on, for the opt-in count. */
  from: "plan" | "plans"
  /** Runs before turning reminders on, so the screen can commit its plan first. */
  onEnable?: () => void
}) {
  const { data: session, isPending } = useSession()
  const signedIn = Boolean(session?.user)
  const [available, setAvailable] = useState(false)
  const [setting, setSetting] = useState<Setting | null>(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    let live = true
    fetch("/api/config")
      .then((r) => (r.ok ? r.json() : {}))
      .then((c: { reminders?: boolean }) => live && setAvailable(Boolean(c.reminders)))
      .catch(() => {
        /* offline: no switch, which is the safe default */
      })
    return () => {
      live = false
    }
  }, [])

  useEffect(() => {
    if (!signedIn || !available) {
      setSetting(null)
      return
    }
    let live = true
    fetch("/api/plan-reminders", { credentials: "include" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { enabled?: boolean; verified?: boolean } | null) => {
        if (live && d) setSetting({ enabled: Boolean(d.enabled), verified: Boolean(d.verified) })
      })
      .catch(() => {
        /* the switch stays hidden rather than showing a state we do not know */
      })
    return () => {
      live = false
    }
  }, [signedIn, available])

  if (!available || isPending) return null

  if (!signedIn) {
    return (
      <p className="text-muted-foreground mt-4 flex items-start gap-1.5 text-sm" data-testid="plan-reminder-signin">
        <Mail className="mt-[3px] size-3.5 shrink-0" strokeWidth={2} aria-hidden />
        Sign in to get your study plan by email each week.
      </p>
    )
  }
  if (!setting) return null

  const toggle = async (next: boolean) => {
    const before = setting
    if (next) onEnable?.()
    setSaving(true)
    setSetting({ ...setting, enabled: next })
    try {
      const res = await fetch("/api/plan-reminders", {
        method: "PUT",
        credentials: "include",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ enabled: next, from }),
      })
      if (!res.ok) throw new Error(String(res.status))
      toast(next ? "Weekly reminders are on. The first one arrives within a day." : "Weekly reminders are off.")
    } catch {
      setSetting(before)
      toast("Could not change reminders", { description: "Check your connection and try again." })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="mt-4 flex items-start gap-3 rounded-lg border bg-card p-4" data-testid="plan-reminder">
      <Switch
        id="plan-reminder-switch"
        data-testid="plan-reminder-switch"
        className="mt-0.5"
        checked={setting.enabled}
        disabled={saving || (!setting.verified && !setting.enabled)}
        onCheckedChange={toggle}
      />
      <div className="min-w-0">
        <label htmlFor="plan-reminder-switch" className="text-sm font-medium">
          Email me my study plan each week
        </label>
        <p className="text-muted-foreground mt-0.5 text-sm leading-relaxed">
          {setting.verified
            ? "One email a week with this week's focus and the days left before your exam. Turn it off here or from any reminder."
            : "Confirm your email address to turn this on. The link is in the email sent when you created your account."}
        </p>
      </div>
    </div>
  )
}
