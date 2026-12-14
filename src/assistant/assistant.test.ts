import { describe, expect, it } from "vitest"
import { renderMarkdown } from "./markdown"
import { assistantHiddenOn, examForPath } from "./context"
import { conversationForRequest } from "./panel"
import { MAX_USER_CHARS, missedQuestionPrompt } from "./questions"
import { takeEvents } from "./stream"
import { GUIDE_PATHS } from "@/data/routes"

describe("assistant markdown", () => {
  it("escapes HTML before formatting anything", () => {
    const out = renderMarkdown('<img src=x onerror="alert(1)"> **bold** `<b>`')
    expect(out).not.toContain("<img")
    expect(out).toContain("&lt;img")
    expect(out).toContain("<strong>bold</strong>")
    expect(out).toContain("<code>&lt;b&gt;</code>")
  })

  it("formats lists, code blocks and paragraphs, and never makes links", () => {
    const out = renderMarkdown("Ports:\n- **22** SSH\n- 443 HTTPS\n\n1. First\n2. Second\n\n```\nshow ip route\n```\nSee https://example.com and [x](https://evil.example)")
    expect(out).toContain("<ul><li><strong>22</strong> SSH</li><li>443 HTTPS</li></ul>")
    expect(out).toContain("<ol><li>First</li><li>Second</li></ol>")
    expect(out).toContain("<pre><code>show ip route</code></pre>")
    expect(out).not.toContain("<a ")
  })

  it("renders a comparison table with escaped cells and the model's <br>", () => {
    const out = renderMarkdown("| Aspect | VLAN | Subnet |\n|--------|:----:|--------|\n| Layer | **2** | 3<br>(IP) |\n| Tag | <script>x</script> | `/24` |\n\nAfter.")
    expect(out).toContain('<div class="assistant-table"><table><thead><tr><th>Aspect</th><th>VLAN</th><th>Subnet</th></tr></thead>')
    expect(out).toContain("<tr><td>Layer</td><td><strong>2</strong></td><td>3<br>(IP)</td></tr>")
    expect(out).toContain("<td>&lt;script&gt;x&lt;/script&gt;</td><td><code>/24</code></td>")
    expect(out).toContain("<p>After.</p>")
    expect(out).not.toContain("<script>")
  })

  it("nests indented bullets under their parent, as the model writes them", () => {
    const out = renderMarkdown("- **Security**\n  - **TCP** stateful\n  - **UDP** stateless\n- Speed\n1. One\n2. Two")
    expect(out).toBe("<ul><li><strong>Security</strong><ul><li><strong>TCP</strong> stateful</li><li><strong>UDP</strong> stateless</li></ul></li><li>Speed</li></ul><ol><li>One</li><li>Two</li></ol>")
  })

  it("renders *emphasis* but leaves code, arithmetic and bold alone", () => {
    expect(renderMarkdown("choose *reliability* and *order*")).toBe("<p>choose <em>reliability</em> and <em>order</em></p>")
    expect(renderMarkdown("`a*b*c` and **bold** and 2 * 3 * 4")).toBe("<p><code>a*b*c</code> and <strong>bold</strong> and 2 * 3 * 4</p>")
  })

  it("leaves a table header as text until its rule line streams in", () => {
    expect(renderMarkdown("| Aspect | VLAN |")).toBe("<p>| Aspect | VLAN |</p>")
  })

  it("survives a code block that is still streaming", () => {
    expect(renderMarkdown("```\nconfigure terminal")).toContain("<pre><code>configure terminal</code></pre>")
  })
})

describe("assistant context", () => {
  it("maps exam, study and guide paths to an exam", () => {
    expect(examForPath("/exam/n10-009")).toBe("n10-009")
    expect(examForPath("/exam/sy0-701/drill")).toBe("sy0-701")
    expect(examForPath("/study/az-104")).toBe("az-104")
    expect(examForPath(GUIDE_PATHS.saa)).toBe("saa-c03")
    expect(examForPath(GUIDE_PATHS.aplus)).toBeUndefined()
    expect(examForPath("/exam/not-an-exam")).toBeUndefined()
    expect(examForPath("/")).toBeUndefined()
  })

  it("hides only on quiz screens", () => {
    expect(assistantHiddenOn("/exam/n10-009/quiz")).toBe(true)
    expect(assistantHiddenOn("/exam/n10-009")).toBe(false)
    expect(assistantHiddenOn("/exam/n10-009/results")).toBe(false)
    expect(assistantHiddenOn(GUIDE_PATHS.nplus)).toBe(false)
  })
})

describe("conversation trimming", () => {
  it("keeps the newest turns within the server limits and starts on a question", () => {
    const long = Array.from({ length: 14 }, (_, i) => ({ role: (i % 2 ? "assistant" : "user") as "user" | "assistant", content: `m${i}` }))
    const out = conversationForRequest(long)
    expect(out.length).toBeLessThanOrEqual(10)
    expect(out[0].role).toBe("user")
    expect(out.at(-1)?.content).toBe("m13")
  })

  it("clips oversized messages and drops history past the character budget", () => {
    const big = [
      { role: "user" as const, content: "q".repeat(5000) },
      { role: "assistant" as const, content: "a".repeat(9000) },
      { role: "user" as const, content: "a".repeat(700) },
      { role: "assistant" as const, content: "b".repeat(4000) },
      { role: "user" as const, content: "latest" },
    ]
    const out = conversationForRequest(big)
    expect(out.at(-1)?.content).toBe("latest")
    expect(out.reduce((n, m) => n + m.content.length, 0)).toBeLessThanOrEqual(12_000)
    for (const m of out) expect(m.content.length).toBeLessThanOrEqual(m.role === "user" ? 800 : 4000)
    expect(out[0].role).toBe("user")
  })
})

describe("answer stream events", () => {
  it("returns complete events and keeps a split one for the next chunk", () => {
    const first = takeEvents('data: "A **VL"\n\ndata: "AN** sp')
    expect(first).toEqual({ texts: ["A **VL"], rest: 'data: "AN** sp' })
    const second = takeEvents(`${first.rest}lits\\n- one"\n\n: comment\n\ndata: {"x":1}\n\n`)
    expect(second).toEqual({ texts: ["AN** splits\n- one"], rest: "" })
  })
})

describe("ask about a missed question", () => {
  const base = {
    exam: "CompTIA Security+ (SY0-701)",
    question: "Which control best prevents tailgating into a server room?",
    chosen: "CCTV cameras",
    correct: "An access control vestibule",
  }

  it("names the exam and carries the question, the learner's answer and the correct one", () => {
    expect(missedQuestionPrompt(base)).toBe(
      [
        "I missed this CompTIA Security+ (SY0-701) practice question.",
        "",
        "Question: Which control best prevents tailgating into a server room?",
        "My answer: CCTV cameras",
        "Correct answer: An access control vestibule",
        "",
        "Explain why the correct answer is right and why mine is wrong.",
      ].join("\n"),
    )
  })

  it("says so when the question was left unanswered", () => {
    const out = missedQuestionPrompt({ ...base, chosen: null })
    expect(out).toContain("My answer: none (I didn't answer it)")
    expect(out).toMatch(/Explain why the correct answer is right\.$/)
    expect(out).not.toContain("why mine is wrong")
  })

  it("always fits the panel's limit, clipping answers before the question", () => {
    const out = missedQuestionPrompt({ ...base, question: `Q ${"word ".repeat(400)}end`, chosen: "x".repeat(900), correct: "y".repeat(900) })
    expect(out.length).toBeLessThanOrEqual(MAX_USER_CHARS)
    expect(out).toMatch(/My answer: x{199}…\n/)
    expect(out).toMatch(/Correct answer: y{199}…\n/)
    expect(out).toMatch(/Question: Q word .*…\n/)
    expect(out.split("\n").at(-1)).toBe("Explain why the correct answer is right and why mine is wrong.")
  })

  it("flattens line breaks inside the question", () => {
    expect(missedQuestionPrompt({ ...base, question: "Line one\n\n  line two" })).toContain("Question: Line one line two\n")
  })
})
