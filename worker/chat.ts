import type { Env } from "./auth"
import { EXAM_IDS } from "../src/data/exam-ids"
import { EXAM_META, EXAM_ORDER } from "../src/data/meta"

/**
 * Study assistant: POST /api/chat.
 *
 * Answers exam-study questions with an open-weight model on Cloudflare Workers
 * AI (default `@cf/openai/gpt-oss-120b`, Apache-2.0). Workers AI runs inside
 * the same Cloudflare account as the site, so no third-party key exists and
 * Cloudflare's Workers AI terms apply: no training on prompts, no retention
 * after the response.
 *
 * Cost control, in order of what bites first:
 * - the Origin must be the site (a stolen endpoint is not a free LLM proxy);
 * - the conversation is capped in turns and characters before it is sent;
 * - per-IP budgets (CHAT_LIMIT) and a global daily cap (CHAT_DAILY_CAP var,
 *   default sized to stay inside the 10,000-neuron free allocation);
 * - max_tokens on the answer.
 * Counters reuse the `reports` table under the sentinel exam_id '__chat', the
 * same pattern as the '__auth' credential throttle; every report and admin
 * query excludes both sentinels.
 *
 * Nothing the visitor types is stored by Cert900: the counter row holds only
 * the hashed IP and a timestamp.
 */

export const CHAT_SENTINEL = "__chat"
export const DEFAULT_CHAT_MODEL = "@cf/openai/gpt-oss-120b"
export const CHAT_LIMIT = { perIpWindow: 12, windowMs: 10 * 60_000, perIpDay: 40, dailyDefault: 120 }
export const CHAT_INPUT = { maxTurns: 10, maxUserChars: 800, maxAssistantChars: 4000, maxTotalChars: 12_000 }
const MAX_OUTPUT_TOKENS = 1200
const ALLOWED_ORIGINS = new Set(["https://cert900.com", "https://www.cert900.com"])

export type ChatMessage = { role: "user" | "assistant"; content: string }

export type ChatRequest = { messages: ChatMessage[]; examId?: string }

/** Shape and size guard. Returns the cleaned request or a reason string. */
export function validateChat(body: unknown): ChatRequest | string {
  if (!body || typeof body !== "object") return "bad payload"
  const { messages, examId } = body as { messages?: unknown; examId?: unknown }
  if (!Array.isArray(messages) || messages.length === 0) return "no messages"
  if (messages.length > CHAT_INPUT.maxTurns) return "too many messages"
  let total = 0
  const clean: ChatMessage[] = []
  for (const m of messages) {
    if (!m || typeof m !== "object") return "bad message"
    const { role, content } = m as { role?: unknown; content?: unknown }
    if (role !== "user" && role !== "assistant") return "bad role"
    if (typeof content !== "string" || !content.trim()) return "empty message"
    const limit = role === "user" ? CHAT_INPUT.maxUserChars : CHAT_INPUT.maxAssistantChars
    if (content.length > limit) return "message too long"
    total += content.length
    clean.push({ role, content })
  }
  if (total > CHAT_INPUT.maxTotalChars) return "conversation too long"
  if (clean[clean.length - 1].role !== "user") return "last message must be the question"
  if (examId !== undefined && (typeof examId !== "string" || !EXAM_IDS.includes(examId))) return "bad exam"
  return { messages: clean, examId: examId as string | undefined }
}

/** The instructions the model receives ahead of the conversation. */
export function systemPrompt(examId?: string, today = new Date()): string {
  const exams = EXAM_ORDER.map((id) => {
    const m = EXAM_META[id]
    return `- ${m.cert}${m.name && !m.cert.includes(m.name) ? ` ${m.name}` : ""} (${m.code})`
  }).join("\n")
  const focus = examId && EXAM_META[examId]
    ? `\nThe learner is currently studying ${EXAM_META[examId].cert} ${EXAM_META[examId].name} (${EXAM_META[examId].code}). Its domains are: ${Object.values(EXAM_META[examId].domains).join("; ")}. Assume questions relate to this exam unless they say otherwise.`
    : ""
  return `You are the Cert900 study assistant on cert900.com, a free practice-exam site. Today is ${today.toISOString().slice(0, 10)}.

Help learners prepare for these certification exams:
${exams}
${focus}

How to answer:
- Teach clearly for beginners: define terms before using them, use short paragraphs, and give a concrete example when it helps.
- Keep answers under about 250 words unless the learner asks for more detail.
- Use simple Markdown only: short paragraphs, bullet lists, **bold** for key terms, and \`code\` for commands, ports, or values. The chat window is narrow, so compare things with a bullet list, not a table, and do not use headings.
- When relevant, name the exam domain or objective the topic belongs to.
- If you are not sure, say so plainly and suggest checking the official exam objectives from the vendor.
- Only help with IT certification study and closely related IT concepts. Politely decline anything else and steer back to the exams.
- Never provide, recreate, or claim to know real exam questions or answers. Cert900 uses original practice questions, and sharing live exam content breaks the vendors' candidate agreements. Explain the concept instead.
- Do not ask for or repeat personal information.`
}

/** gpt-oss writes U+2010/U+2011 hyphens ("N10‑009"); the site font has no glyph for them. */
export function tidy(text: string): string {
  return text.replace(/[‐‑]/g, "-")
}

/**
 * The visible-text delta in one upstream stream event, or "" for anything
 * else (reasoning, metadata, usage). Workers AI's streaming shape for
 * gpt-oss is not documented per model, so this accepts the three shapes
 * Workers AI emits for text models.
 */
export function extractDelta(event: unknown): string {
  if (!event || typeof event !== "object") return ""
  const e = event as Record<string, unknown>
  if (typeof e.response === "string") return e.response
  const choice = Array.isArray(e.choices) ? (e.choices[0] as Record<string, unknown> | undefined) : undefined
  const delta = choice?.delta as Record<string, unknown> | undefined
  if (delta && typeof delta.content === "string") return delta.content
  if (e.type === "response.output_text.delta" && typeof e.delta === "string") return e.delta
  return ""
}

/** The answer text in a non-streaming result, for runtimes that ignore `stream`. */
export function extractFullText(result: unknown): string {
  if (!result || typeof result !== "object") return ""
  const r = result as Record<string, unknown>
  if (typeof r.response === "string") return r.response
  const choice = Array.isArray(r.choices) ? (r.choices[0] as Record<string, unknown> | undefined) : undefined
  const message = choice?.message as Record<string, unknown> | undefined
  if (message && typeof message.content === "string") return message.content
  if (Array.isArray(r.output)) {
    const parts: string[] = []
    for (const item of r.output as Record<string, unknown>[]) {
      if (item?.type !== "message" || !Array.isArray(item.content)) continue
      for (const c of item.content as Record<string, unknown>[]) if (typeof c?.text === "string") parts.push(c.text)
    }
    return parts.join("")
  }
  return ""
}

/** One outgoing event: the answer text as a JSON string. */
export function answerEvent(text: string): string {
  return `data: ${JSON.stringify(text)}\n\n`
}

/**
 * Workers AI's events in, the panel's events out: one `data: "<text>"` event
 * per visible delta, with reasoning, usage and metadata dropped.
 */
export function answerStream(upstream: ReadableStream<Uint8Array>): ReadableStream<Uint8Array> {
  const decoder = new TextDecoder()
  const encoder = new TextEncoder()
  let buffer = ""
  const handleLine = (line: string, controller: TransformStreamDefaultController<Uint8Array>) => {
    const trimmed = line.trim()
    if (!trimmed.startsWith("data:")) return
    const data = trimmed.slice(5).trim()
    if (!data || data === "[DONE]") return
    try {
      const text = extractDelta(JSON.parse(data))
      if (text) controller.enqueue(encoder.encode(answerEvent(tidy(text))))
    } catch {
      // A partial or non-JSON line carries no answer text.
    }
  }
  return upstream.pipeThrough(
    new TransformStream<Uint8Array, Uint8Array>({
      transform(chunk, controller) {
        buffer += decoder.decode(chunk, { stream: true })
        const lines = buffer.split(/\r?\n/)
        buffer = lines.pop() ?? ""
        for (const line of lines) handleLine(line, controller)
      },
      flush(controller) {
        buffer += decoder.decode()
        if (buffer) handleLine(buffer, controller)
      },
    }),
  )
}

async function chatIpHash(req: Request): Promise<string> {
  const ip = req.headers.get("CF-Connecting-IP") ?? "unknown"
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`report:${ip}`))
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("")
}

function jsonError(error: string, status: number): Response {
  return new Response(JSON.stringify({ error }), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  })
}

/** The request comes from the site itself (or loopback in local development). Also guards /api/count. */
export function originAllowed(req: Request, env: Pick<Env, "BETTER_AUTH_URL">): boolean {
  const origin = req.headers.get("Origin")
  if (!origin) return false
  if (ALLOWED_ORIGINS.has(origin)) return true
  // Local development and the isolated test harness serve from loopback.
  if ((env.BETTER_AUTH_URL ?? "").includes("localhost") || (env.BETTER_AUTH_URL ?? "").includes("127.0.0.1")) {
    try {
      const host = new URL(origin).hostname
      return host === "localhost" || host === "127.0.0.1"
    } catch {
      return false
    }
  }
  return false
}

/** Per-IP and global budgets; records the request when it is allowed. */
async function chatAllowed(req: Request, env: Env): Promise<boolean> {
  const hash = await chatIpHash(req)
  const now = Date.now()
  const daily = Number(env.CHAT_DAILY_CAP) > 0 ? Number(env.CHAT_DAILY_CAP) : CHAT_LIMIT.dailyDefault
  const row = await env.DB.prepare(
    `SELECT COUNT(*) AS total, SUM(ip_hash = ?1) AS mineDay, SUM(ip_hash = ?1 AND created_at > ?3) AS mineWindow
     FROM reports WHERE exam_id = '${CHAT_SENTINEL}' AND created_at > ?2`,
  )
    .bind(hash, now - 86_400_000, now - CHAT_LIMIT.windowMs)
    .first<{ total: number; mineDay: number | null; mineWindow: number | null }>()
  if ((row?.total ?? 0) >= daily) return false
  if ((row?.mineDay ?? 0) >= CHAT_LIMIT.perIpDay) return false
  if ((row?.mineWindow ?? 0) >= CHAT_LIMIT.perIpWindow) return false
  await env.DB.prepare(`INSERT INTO reports (exam_id, ref, ip_hash, created_at) VALUES ('${CHAT_SENTINEL}', 'chat', ?, ?)`)
    .bind(hash, now)
    .run()
  return true
}

export async function handleChat(req: Request, env: Env): Promise<Response> {
  if (req.method !== "POST") return jsonError("method not allowed", 405)
  if (!originAllowed(req, env)) return jsonError("forbidden", 403)
  if (!env.AI) return jsonError("unavailable", 503)

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return jsonError("bad json", 400)
  }
  const parsed = validateChat(body)
  if (typeof parsed === "string") return jsonError(parsed, 400)

  if (!(await chatAllowed(req, env))) return jsonError("rate limited", 429)

  const model = env.CHAT_MODEL || DEFAULT_CHAT_MODEL
  const messages = [{ role: "system", content: systemPrompt(parsed.examId) }, ...parsed.messages]
  let result: unknown
  try {
    result = await env.AI.run(model as Parameters<Ai["run"]>[0], {
      messages,
      stream: true,
      max_tokens: MAX_OUTPUT_TOKENS,
      temperature: 0.4,
      // Measured 2026-12-10: low effort cuts the silent reasoning phase from
      // about 1.6 s to 0.6 s before the first word, with the same answers.
      reasoning_effort: "low",
    } as never)
  } catch (err) {
    console.log(`chat: model error ${String(err).slice(0, 200)}`)
    return jsonError("unavailable", 503)
  }

  // Server-sent events because Cloudflare compresses text/plain, and
  // compression holds the whole answer back until it is finished; it never
  // compresses text/event-stream. no-transform says the same to any proxy.
  const headers = {
    "content-type": "text/event-stream; charset=utf-8",
    "cache-control": "no-store, no-transform",
    "x-content-type-options": "nosniff",
  }
  if (result instanceof ReadableStream) return new Response(answerStream(result), { headers })
  const text = tidy(extractFullText(result))
  if (!text) return jsonError("unavailable", 503)
  return new Response(answerEvent(text), { headers })
}
