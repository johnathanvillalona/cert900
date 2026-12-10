import { assistantHiddenOn } from "./context"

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

let mounted = false

export function mountAssistant(): void {
  if (mounted || typeof document === "undefined") return
  mounted = true

  const button = document.createElement("button")
  button.type = "button"
  button.className = "assistant-launcher"
  button.dataset.testid = "assistant-launcher"
  button.setAttribute("aria-label", "Ask the study assistant")
  button.setAttribute("aria-expanded", "false")
  button.setAttribute("aria-controls", "assistant-panel")
  button.innerHTML = MASCOT_SVG
  document.body.appendChild(button)

  let panel: PanelModule | null = null
  let loading: Promise<PanelModule> | null = null

  const hop = () => {
    const svg = button.querySelector("svg")
    if (!svg) return
    svg.classList.remove("mascot-hop")
    // Reading layout restarts the one-shot animation on the next class add.
    void (svg as unknown as HTMLElement).getBoundingClientRect()
    svg.classList.add("mascot-hop")
  }

  const setExpanded = (open: boolean) => button.setAttribute("aria-expanded", String(open))

  button.addEventListener("click", async () => {
    hop()
    loading ??= import("./panel")
    try {
      panel ??= await loading
    } catch {
      loading = null
      return
    }
    panel.togglePanel({ launcher: button, onToggle: setExpanded })
  })

  const sync = () => {
    const hidden = assistantHiddenOn(location.pathname)
    button.hidden = hidden
    if (hidden) panel?.closePanel()
  }
  sync()
  window.addEventListener("popstate", sync)
  window.addEventListener(ROUTE_EVENT, sync)
}
