import { examForPath } from "./context"
import { renderMarkdown } from "./markdown"
import { MAX_USER_CHARS } from "./questions"
import { takeEvents } from "./stream"

/**
 * The study-assistant chat panel (lazy chunk; see launcher.ts).
 *
 * The conversation lives in this tab's sessionStorage only, so it survives
 * moving between pages and disappears when the tab closes. Nothing is stored
 * server-side (worker/chat.ts keeps only a hashed-IP rate-limit counter).
 * Limits mirror worker/chat.ts CHAT_INPUT so the server never has to reject a
 * conversation the panel built.
 */
type Msg = { role: "user" | "assistant"; content: string }

const STORE_KEY = "cert900:assistant:v1"
const MAX_TURNS = 10
const MAX_ASSISTANT_CHARS = 4000
const MAX_TOTAL_CHARS = 12_000

const EXAM_LABELS: Record<string, string> = {
  "220-1201": "A+ Core 1",
  "220-1202": "A+ Core 2",
  "n10-009": "Network+",
  "sy0-701": "Security+ SY0-701",
  "sy0-801": "Security+ SY0-801",
  "ccna-200-301": "CCNA",
  "aif-c01": "AWS AI Practitioner",
  "clf-c02": "AWS Cloud Practitioner",
  "saa-c03": "AWS Solutions Architect Associate",
  "az-900": "AZ-900",
  "az-104": "AZ-104",
  "sc-900": "SC-900",
}

const ERRORS: Record<number, string> = {
  429: "You've reached the question limit for now. Try again in a few minutes.",
  503: "The study assistant is unavailable right now. Try again later.",
}

let root: HTMLElement | null = null
let open = false
let busy = false
let messages: Msg[] = []
let launcherRef: HTMLElement | null = null
let returnRef: HTMLElement | null = null
let toggleCb: ((open: boolean) => void) | null = null

function load(): Msg[] {
  try {
    const raw = sessionStorage.getItem(STORE_KEY)
    const parsed = raw ? (JSON.parse(raw) as unknown) : []
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (m): m is Msg => !!m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string",
    )
  } catch {
    return []
  }
}

function save(): void {
  try {
    sessionStorage.setItem(STORE_KEY, JSON.stringify(messages.slice(-MAX_TURNS * 2)))
  } catch {
    // Storage blocked: the conversation still works for this page.
  }
}

/** The tail of the conversation that fits the server's limits, ending on the question. */
export function conversationForRequest(all: Msg[]): Msg[] {
  const clipped = all
    .filter((m) => m.content.trim())
    .map((m) => ({ role: m.role, content: m.content.slice(0, m.role === "user" ? MAX_USER_CHARS : MAX_ASSISTANT_CHARS) }))
  const out: Msg[] = []
  let total = 0
  for (let i = clipped.length - 1; i >= 0 && out.length < MAX_TURNS; i--) {
    if (total + clipped[i].content.length > MAX_TOTAL_CHARS) break
    total += clipped[i].content.length
    out.unshift(clipped[i])
  }
  while (out.length && out[0].role !== "user") out.shift()
  return out
}

function suggestions(examId?: string): string[] {
  const label = examId ? EXAM_LABELS[examId] : undefined
  if (label) {
    return [
      `What are the main domains on the ${label} exam?`,
      `Explain a hard ${label} topic with an example`,
      `How should I plan my ${label} study time?`,
    ]
  }
  return ["Explain subnetting with an example", "What is the difference between TCP and UDP?", "How should I plan my study time?"]
}

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, text?: string): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag)
  if (cls) node.className = cls
  if (text) node.textContent = text
  return node
}

function build(): HTMLElement {
  const panel = el("section", "assistant-panel")
  panel.id = "assistant-panel"
  panel.dataset.testid = "assistant-panel"
  panel.setAttribute("role", "dialog")
  panel.setAttribute("aria-label", "Study assistant")
  panel.hidden = true

  const header = el("header", "assistant-header")
  const titles = el("div")
  titles.append(el("h2", "assistant-title", "Study assistant"), el("p", "assistant-subtitle", "Ask about any exam on Cert900"))
  const actions = el("div", "assistant-actions")
  const reset = el("button", "assistant-icon-button", "New chat")
  reset.type = "button"
  reset.dataset.testid = "assistant-new-chat"
  reset.addEventListener("click", () => {
    if (busy) return
    messages = []
    save()
    renderMessages()
    input().focus()
  })
  const close = el("button", "assistant-icon-button assistant-close")
  close.type = "button"
  close.setAttribute("aria-label", "Close the study assistant")
  close.dataset.testid = "assistant-close"
  close.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`
  close.addEventListener("click", () => closePanel())
  actions.append(reset, close)
  header.append(titles, actions)

  const log = el("div", "assistant-log")
  log.dataset.testid = "assistant-log"
  log.setAttribute("aria-live", "polite")

  const form = el("form", "assistant-form")
  const textarea = el("textarea", "assistant-input")
  textarea.rows = 1
  textarea.maxLength = MAX_USER_CHARS
  textarea.placeholder = "Ask a question about an exam topic"
  textarea.setAttribute("aria-label", "Your question")
  textarea.dataset.testid = "assistant-input"
  textarea.addEventListener("input", () => {
    textarea.style.height = "auto"
    textarea.style.height = `${Math.min(textarea.scrollHeight, 120)}px`
  })
  textarea.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
      e.preventDefault()
      form.requestSubmit()
    }
  })
  const send = el("button", "assistant-send", "Send")
  send.type = "submit"
  send.dataset.testid = "assistant-send"
  form.append(textarea, send)
  form.addEventListener("submit", (e) => {
    e.preventDefault()
    void ask(textarea.value)
  })

  const note = el(
    "p",
    "assistant-note",
    "Answers come from an open-source AI model and can be wrong. Check important details against the official exam objectives, and don't share personal information.",
  )

  panel.append(header, log, form, note)
  panel.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      e.stopPropagation()
      closePanel()
    }
  })
  return panel
}

const input = () => root!.querySelector<HTMLTextAreaElement>(".assistant-input")!
const log = () => root!.querySelector<HTMLElement>(".assistant-log")!

function bubble(m: Msg, streaming = false): HTMLElement {
  const node = el("div", `assistant-msg assistant-msg-${m.role}`)
  node.dataset.testid = `assistant-msg-${m.role}`
  if (m.role === "assistant") {
    node.innerHTML = m.content ? renderMarkdown(m.content) : '<p class="assistant-typing">Thinking…</p>'
    if (streaming) node.setAttribute("aria-busy", "true")
  } else {
    node.textContent = m.content
  }
  return node
}

function renderMessages(): void {
  const box = log()
  box.replaceChildren()
  const intro = el("div", "assistant-msg assistant-msg-assistant assistant-intro")
  intro.innerHTML =
    "<p>Hi. I can explain exam topics, compare similar concepts, and help you plan your study time for CompTIA, Cisco, AWS, and Microsoft Azure certifications.</p>"
  box.append(intro)
  if (messages.length === 0) {
    const list = el("div", "assistant-suggestions")
    for (const s of suggestions(examForPath(location.pathname))) {
      const chip = el("button", "assistant-chip", s)
      chip.type = "button"
      chip.dataset.testid = "assistant-suggestion"
      chip.addEventListener("click", () => void ask(s))
      list.append(chip)
    }
    box.append(list)
  }
  for (const m of messages) box.append(bubble(m))
  box.scrollTop = box.scrollHeight
}

function setBusy(next: boolean): void {
  busy = next
  if (!root) return
  root.querySelector<HTMLButtonElement>(".assistant-send")!.disabled = next
  root.setAttribute("aria-busy", String(next))
}

async function ask(raw: string): Promise<void> {
  const question = raw.trim().slice(0, MAX_USER_CHARS)
  if (!question || busy || !root) return
  input().value = ""
  input().style.height = "auto"
  messages.push({ role: "user", content: question })
  save()
  renderMessages()

  const answer: Msg = { role: "assistant", content: "" }
  const node = bubble(answer, true)
  log().append(node)
  log().scrollTop = log().scrollHeight
  setBusy(true)

  const fail = (text: string) => {
    node.className = "assistant-msg assistant-msg-error"
    node.dataset.testid = "assistant-error"
    node.removeAttribute("aria-busy")
    node.textContent = text
    // Drop the unanswered question from history so the next request still
    // alternates user/assistant; its bubble stays visible until the next render.
    messages.pop()
    save()
  }

  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ messages: conversationForRequest(messages), examId: examForPath(location.pathname) }),
    })
    if (!res.ok || !res.body) {
      fail(ERRORS[res.status] ?? "Something went wrong. Try again.")
      return
    }
    const reader = res.body.getReader()
    const decoder = new TextDecoder()
    let pending = ""
    let frame = 0
    for (;;) {
      const { done, value } = await reader.read()
      if (done) break
      const { texts, rest } = takeEvents(pending + decoder.decode(value, { stream: true }))
      pending = rest
      if (!texts.length) continue
      answer.content += texts.join("")
      if (!frame) {
        frame = requestAnimationFrame(() => {
          frame = 0
          node.innerHTML = renderMarkdown(answer.content)
          log().scrollTop = log().scrollHeight
        })
      }
    }
    answer.content += takeEvents(`${pending}${decoder.decode()}\n\n`).texts.join("")
    if (frame) cancelAnimationFrame(frame)
    if (!answer.content.trim()) {
      fail(ERRORS[503])
      return
    }
    node.innerHTML = renderMarkdown(answer.content)
    node.removeAttribute("aria-busy")
    messages.push({ role: "assistant", content: answer.content.slice(0, MAX_ASSISTANT_CHARS) })
    save()
  } catch {
    fail("Couldn't reach the study assistant. Check your connection and try again.")
  } finally {
    setBusy(false)
    log().scrollTop = log().scrollHeight
  }
}

type PanelOptions = {
  launcher: HTMLElement
  onToggle: (open: boolean) => void
  /** Where focus goes on close when a button other than the launcher opened the panel. */
  returnFocus?: HTMLElement
}

export function openPanel(opts: PanelOptions): void {
  launcherRef = opts.launcher
  returnRef = opts.returnFocus ?? null
  toggleCb = opts.onToggle
  if (!root) {
    messages = load()
    root = build()
    document.body.appendChild(root)
  }
  renderMessages()
  root.hidden = false
  open = true
  toggleCb(true)
  input().focus()
}

export function closePanel(): void {
  if (!root || !open) return
  root.hidden = true
  open = false
  toggleCb?.(false)
  const target = returnRef?.isConnected ? returnRef : launcherRef
  returnRef = null
  target?.focus()
}

export function togglePanel(opts: PanelOptions): void {
  if (open) closePanel()
  else openPanel(opts)
}

/** Sends a question built elsewhere; while an answer is still streaming it waits in the input instead. */
export function askQuestion(text: string): void {
  if (!root) return
  if (busy) {
    const box = input()
    box.value = text.slice(0, MAX_USER_CHARS)
    box.dispatchEvent(new Event("input"))
    box.focus()
    return
  }
  void ask(text)
}
