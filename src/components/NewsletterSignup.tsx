import { useEffect, useState } from "react"
import { Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

/**
 * Whether this deploy can actually take signups.
 *
 * Same gate as email sign-in: no mail transport means no confirmation email,
 * and a form that quietly swallows addresses is worse than no form at all.
 */
export function useNewsletterEnabled(): boolean {
  const [enabled, setEnabled] = useState(false)
  useEffect(() => {
    let live = true
    fetch("/api/config")
      .then((r) => (r.ok ? r.json() : { newsletter: false }))
      .then((c) => live && setEnabled(Boolean(c.newsletter)))
      .catch(() => {
        /* offline or blocked: no form, which is the safe default */
      })
    return () => {
      live = false
    }
  }, [])
  return enabled
}

/** What the form says in each place it appears. */
const COPY = {
  landing: {
    frame: "mt-3 border-t pt-3",
    label: "Get one of these by email each morning.",
  },
  results: {
    frame: "mt-6 rounded-lg border bg-card p-5",
    label: "Get a practice question by email each morning. Questions rotate across CompTIA, Cisco, AWS, and Microsoft exams.",
  },
} as const

/**
 * One-field signup for the daily question.
 *
 * Placed only where someone has finished answering questions: under the question of
 * the day on the home page, and on the results screen after a session. No modal,
 * no interstitial, and nothing here gates a question. `source` goes to the Worker,
 * which counts confirmation emails sent per placement.
 */
export function NewsletterSignup({ source = "landing" }: { source?: keyof typeof COPY }) {
  const copy = COPY[source]
  const enabled = useNewsletterEnabled()
  const [email, setEmail] = useState("")
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle")
  if (!enabled) return null

  if (state === "sent") {
    return (
      <p className={`text-muted-foreground text-sm ${copy.frame}`} data-testid="newsletter-sent">
        Check your inbox and click the link to confirm. Nothing is sent until you do.
      </p>
    )
  }

  return (
    <form
      className={copy.frame}
      data-testid="newsletter-form"
      data-source={source}
      onSubmit={async (e) => {
        e.preventDefault()
        setState("sending")
        try {
          const res = await fetch("/api/newsletter/subscribe", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, source }),
          })
          setState(res.ok ? "sent" : "error")
        } catch {
          setState("error")
        }
      }}
    >
      <label htmlFor="nl-email" className="text-muted-foreground flex items-start gap-1.5 text-sm">
        <Mail className="mt-[3px] size-3.5 shrink-0" strokeWidth={2} aria-hidden />
        {copy.label}
      </label>
      <div className="mt-2 flex flex-wrap gap-2">
        <Input
          id="nl-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          autoComplete="email"
          className="h-9 max-w-64 flex-1"
        />
        <Button type="submit" size="sm" className="h-9" disabled={state === "sending"}>
          {state === "sending" ? "Sending" : "Subscribe"}
        </Button>
      </div>
      {state === "error" && (
        <p className="text-destructive mt-2 text-xs">That did not go through. Try again in a minute.</p>
      )}
      <p className="text-muted-foreground mt-2 text-xs">
        One question a day. Unsubscribe from any email in one click.
      </p>
    </form>
  )
}
