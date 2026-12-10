/**
 * Minimal, safe Markdown for assistant answers. Everything is HTML-escaped
 * first, then a small subset is formatted: paragraphs, bullet and numbered
 * lists (two levels), simple tables, fenced code blocks, `inline code`,
 * **bold** and *emphasis*. Links are never
 * created: a model can invent URLs, and the panel should not turn them into
 * something to click.
 */
export function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;")
}

/** Code spans first, so ** and * inside them stay literal; then bold, then emphasis. */
function inline(s: string): string {
  return escapeHtml(s)
    .split(/(`[^`\n]+`)/)
    .map((part) =>
      part.length > 2 && part.startsWith("`") && part.endsWith("`")
        ? `<code>${part.slice(1, -1)}</code>`
        : part
            .replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>")
            .replace(/(^|[^*\w])\*(?![\s*])([^*\n]*[^\s*])\*(?![*\w])/g, "$1<em>$2</em>"),
    )
    .join("")
}

const LIST_ITEM = /^(\s*)([-*•]|\d+[.)])\s+(.*)$/

type ListItem = { indent: number; ordered: boolean; text: string }

/** Indented items nest under the item above them (the model writes two levels). */
function renderList(items: ListItem[], start: number, indent: number): [string, number] {
  let html = ""
  let j = start
  while (j < items.length && items[j].indent >= indent) {
    if (items[j].indent === indent && items[j].ordered !== items[start].ordered) break
    if (items[j].indent > indent && html) {
      const [child, next] = renderList(items, j, items[j].indent)
      html = `${html.slice(0, -"</li>".length)}${child}</li>`
      j = next
      continue
    }
    html += `<li>${inline(items[j].text)}</li>`
    j++
  }
  const tag = items[start].ordered ? "ol" : "ul"
  return [`<${tag}>${html}</${tag}>`, j]
}

const TABLE_ROW = /^\s*\|/
const TABLE_RULE = /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/

function tableCells(row: string): string[] {
  return row.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim())
}

/** A cell may carry the model's literal <br>; that one tag is restored after escaping. */
function tableCell(tag: "th" | "td", text: string): string {
  return `<${tag}>${inline(text).replace(/&lt;br\s*\/?&gt;/gi, "<br>")}</${tag}>`
}

export function renderMarkdown(src: string): string {
  const out: string[] = []
  const lines = src.replace(/\r\n?/g, "\n").split("\n")
  let i = 0
  let para: string[] = []
  const flush = () => {
    if (para.length) out.push(`<p>${para.map(inline).join("<br>")}</p>`)
    para = []
  }
  while (i < lines.length) {
    const line = lines[i]
    if (/^\s*```/.test(line)) {
      flush()
      const code: string[] = []
      i++
      while (i < lines.length && !/^\s*```/.test(lines[i])) code.push(lines[i++])
      i++ // closing fence (or end of a still-streaming block)
      out.push(`<pre><code>${escapeHtml(code.join("\n"))}</code></pre>`)
      continue
    }
    // Tables need the header rule; until it streams in, the row reads as text.
    if (TABLE_ROW.test(line) && i + 1 < lines.length && TABLE_RULE.test(lines[i + 1])) {
      flush()
      const head = tableCells(line)
      i += 2
      const rows: string[] = []
      while (i < lines.length && TABLE_ROW.test(lines[i])) {
        rows.push(`<tr>${tableCells(lines[i++]).map((c) => tableCell("td", c)).join("")}</tr>`)
      }
      out.push(`<div class="assistant-table"><table><thead><tr>${head.map((c) => tableCell("th", c)).join("")}</tr></thead><tbody>${rows.join("")}</tbody></table></div>`)
      continue
    }
    if (LIST_ITEM.test(line)) {
      flush()
      const items: ListItem[] = []
      for (let m; i < lines.length && (m = LIST_ITEM.exec(lines[i])); i++) {
        items.push({ indent: m[1].replace(/\t/g, "    ").length, ordered: /\d/.test(m[2]), text: m[3] })
      }
      const base = Math.min(...items.map((it) => it.indent))
      for (let j = 0; j < items.length; ) {
        const [html, next] = renderList(items, j, base)
        out.push(html)
        j = next
      }
      continue
    }
    const heading = /^\s*#{1,6}\s+(.*)$/.exec(line)
    if (heading) {
      flush()
      out.push(`<p><strong>${inline(heading[1])}</strong></p>`)
      i++
      continue
    }
    if (!line.trim()) flush()
    else para.push(line.trim())
    i++
  }
  flush()
  return out.join("")
}
