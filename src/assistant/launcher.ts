import { assistantHiddenOn } from "./context"
import { countEvent } from "../lib/counts"

/**
 * Floating study-assistant launcher: the header mascot, bottom-right, on every
 * page (the SPA and the static guides). Framework-free so the guides' tiny
 * client script can mount it too; the chat panel itself is a separate chunk
 * that loads on the first click.
 *
 * Blink and hop reuse the header mascot's CSS (.mascot-eyes, .mascot-hop).
 * Hidden on quiz screens so timed exams stay realistic and the quiz controls
 * stay clear. The SPA announces navigation with a `cert900:route` event.
 */
export const ROUTE_EVENT = "cert900:route"

const MASCOT_SVG = `<svg class="mascot-svg assistant-mascot" viewBox="0 0 40 44" aria-hidden="true" focusable="false">
  <ellipse class="mascot-shadow" cx="20" cy="41.6" rx="10" ry="1.8" fill="#151b29" opacity="0.14"/>
  <g class="mascot-body">
    <line x1="20" y1="9.5" x2="20" y2="4.5" stroke="#151b29" stroke-width="2" stroke-linecap="round"/>
    <circle class="mascot-tip" cx="20" cy="3.6" r="2.6" fill="#f2b27c" stroke="#151b29" stroke-width="1.5"/>
    <rect x="11" y="34.5" width="6" height="4.5" rx="2.2" fill="#151b29"/>
    <rect x="23" y="34.5" width="6" height="4.5" rx="2.2" fill="#151b29"/>
    <rect x="5" y="9" width="30" height="27" rx="10" fill="#f2b27c" stroke="#151b29" stroke-width="2"/>
    <rect x="10" y="14" width="20" height="13" rx="4.5" fill="#151b29"/>
    <g class="mascot-eyes" fill="#f8fafc">
      <rect x="14" y="17.5" width="3.2" height="5" rx="1.6"/>
      <rect x="22.8" y="17.5" width="3.2" height="5" rx="1.6"/>
    </g>
    <g class="mascot-happy" fill="none" stroke="#f8fafc" stroke-width="1.7" stroke-linecap="round">
      <path d="M13.8 21.6q1.8-2.8 3.6 0"/>
      <path d="M22.6 21.6q1.8-2.8 3.6 0"/>
    </g>
    <circle cx="10.6" cy="30.6" r="1.7" fill="#e0855a" opacity="0.55"/>
    <circle cx="29.4" cy="30.6" r="1.7" fill="#e0855a" opacity="0.55"/>
    <path d="M17 30.6q3 2.3 6 0" fill="none" stroke="#151b29" stroke-width="1.6" stroke-linecap="round"/>
  </g>
</svg>`

type PanelModule = typeof import("./panel")

/** Set once the hint has shown or the robot was used, so the hint never repeats. Covered by the privacy policy's "settings" in local storage. */
export const HINT_KEY = "cert900:assistant-hint:v1"
const HINT_DELAY_MS = 2500
const HINT_VISIBLE_MS = 8000

let launcher: HTMLButtonElement | null = null
let panel: PanelModule | null = null
let loading: Promise<PanelModule> | null = null
let hint: HTMLElement | null = null
let hintTimer = 0
/** Set while the hint's own button forwards its click to the robot, so the open counts as "hint". */
let openedFromHint = false

async function loadPanel(): Promise<PanelModule | null> {
  loading ??= import("./panel")
  try {
    panel ??= await loading
    return panel
  } catch {
    loading = null
    return null
  }
}

const setExpanded = (open: boolean) => launcher?.setAttribute("aria-expanded", String(open))

function hintSeen(): boolean {
  try {
    return localStorage.getItem(HINT_KEY) !== null
  } catch {
    // Storage blocked: skip the hint rather than show it on every page.
    return true
  }
}

function markHintSeen(): void {
  try {
    localStorage.setItem(HINT_KEY, "1")
  } catch {
    // Storage blocked: nothing to remember.
  }
}

function hideHint(): void {
  window.clearTimeout(hintTimer)
  hint?.remove()
  hint = null
}

/**
 * A one-time speech bubble by the robot, so first-time visitors learn it is a
 * chat. Never takes focus, never returns once shown, and stays away from quiz
 * screens and an open panel.
 */
function showHint(): void {
  if (!launcher || launcher.hidden || launcher.getAttribute("aria-expanded") === "true" || hintSeen()) return
  markHintSeen()
  const bubble = document.createElement("div")
  bubble.className = "assistant-hint"
  bubble.dataset.testid = "assistant-hint"
  bubble.setAttribute("role", "status")
  const text = document.createElement("button")
  text.type = "button"
  text.className = "assistant-hint-text"
  text.dataset.testid = "assistant-hint-open"
  text.textContent = "Have a question about an exam topic? Ask the study assistant."
  text.addEventListener("click", () => {
    openedFromHint = true
    launcher?.click()
  })
  const close = document.createElement("button")
  close.type = "button"
  close.className = "assistant-hint-close"
  close.dataset.testid = "assistant-hint-close"
  close.setAttribute("aria-label", "Dismiss")
  close.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 7l10 10M17 7L7 17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`
  close.addEventListener("click", hideHint)
  bubble.append(text, close)
  document.body.appendChild(bubble)
  hint = bubble
  hintTimer = window.setTimeout(hideHint, HINT_VISIBLE_MS)
}

export function mountAssistant(): void {
  if (launcher || typeof document === "undefined") return

  const button = document.createElement("button")
  button.type = "button"
  button.className = "assistant-launcher"
  button.dataset.testid = "assistant-launcher"
  button.setAttribute("aria-label", "Ask the study assistant")
  button.setAttribute("aria-expanded", "false")
  button.setAttribute("aria-controls", "assistant-panel")
  button.innerHTML = MASCOT_SVG
  document.body.appendChild(button)
  launcher = button

  const hop = () => {
    const svg = button.querySelector("svg")
    if (!svg) return
    svg.classList.remove("mascot-hop")
    // Reading layout restarts the one-shot animation on the next class add.
    void (svg as unknown as HTMLElement).getBoundingClientRect()
    svg.classList.add("mascot-hop")
  }

  button.addEventListener("click", async () => {
    const source = openedFromHint ? "hint" : "launcher"
    openedFromHint = false
    const opening = button.getAttribute("aria-expanded") !== "true"
    markHintSeen()
    hideHint()
    hop()
    const p = await loadPanel()
    if (!p) return
    p.togglePanel({ launcher: button, onToggle: setExpanded })
    if (opening) countEvent("assistant_open", source)
  })

  const sync = () => {
    const hidden = assistantHiddenOn(location.pathname)
    button.hidden = hidden
    if (hidden) {
      hideHint()
      panel?.closePanel()
    }
  }
  sync()
  window.addEventListener("popstate", sync)
  window.addEventListener(ROUTE_EVENT, sync)
  if (!hintSeen()) hintTimer = window.setTimeout(showHint, HINT_DELAY_MS)
}

/**
 * Opens the panel and asks `question`, for buttons elsewhere on the page such
 * as "Ask about this question" on exam results. Focus returns to `from` when
 * the panel closes.
 */
export async function askAssistant(question: string, from?: HTMLElement): Promise<void> {
  mountAssistant()
  if (!launcher || launcher.hidden) return
  markHintSeen()
  hideHint()
  const p = await loadPanel()
  if (!p) return
  p.openPanel({ launcher, onToggle: setExpanded, returnFocus: from })
  p.askQuestion(question)
  countEvent("assistant_open", "question")
}
