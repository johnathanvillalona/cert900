import { COUNT_PATH, partnerFor, validCount, type CountEvent } from "./count-events"

export { COUNT_EVENTS, COUNT_PATH, partnerFor, validCount, type CountEvent } from "./count-events"

/*
 * Cookie-free daily totals (privacy policy, "Analytics"): how many practice
 * sessions start and finish, how often the study assistant opens, and how many
 * partner links are clicked. GA4 only sees visitors who choose Allow analytics,
 * so these totals are the only count of what everyone else uses.
 *
 * What leaves the browser is an event name and a key from the fixed lists in
 * count-events.ts, nothing else: no cookies (credentials: "omit"), no
 * identifiers, no page address. The Worker (worker/counts.ts) checks the same
 * lists and adds one to a per-day row, so a total never holds anything about a
 * person.
 */

/** Adds one to today's total for this event. Never throws, never blocks, never sends cookies. */
export function countEvent(event: CountEvent, key: string): void {
  if (typeof fetch === "undefined" || !validCount(event, key)) return
  try {
    void fetch(COUNT_PATH, {
      method: "POST",
      body: JSON.stringify({ event, key }),
      headers: { "Content-Type": "text/plain" },
      credentials: "omit",
      // Survives the page being left, for a partner link opened in the same tab.
      keepalive: true,
    }).catch(() => {})
  } catch {
    // Counting must never interrupt learning.
  }
}

let partnerCounterInstalled = false

/**
 * Counts clicks on partner links (rel="sponsored") anywhere on the page, by
 * program and surface. Delegated, so it covers the prerendered guides and the
 * app alike; capture phase, so nothing that stops propagation can skip it.
 */
export function installPartnerCounter(): void {
  if (partnerCounterInstalled || typeof document === "undefined") return
  partnerCounterInstalled = true
  const onClick = (e: MouseEvent) => {
    if (e.type === "auxclick" && e.button !== 1) return
    const target = e.target instanceof Element ? e.target : null
    const link = target?.closest<HTMLAnchorElement>("a[rel~='sponsored'][href]")
    if (!link) return
    const partner = partnerFor(link.href)
    const surface = link.closest<HTMLElement>("[data-partner-surface]")?.dataset.partnerSurface
    if (partner && surface) countEvent("partner_click", `${partner}:${surface}`)
  }
  document.addEventListener("click", onClick, true)
  document.addEventListener("auxclick", onClick, true)
}
