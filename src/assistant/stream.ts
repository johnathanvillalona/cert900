/**
 * Reads the study assistant's server-sent events (worker/chat.ts
 * `answerEvent`): each event is `data: "<text>"` with the text as a JSON
 * string. Returns the texts of every complete event and the unfinished tail,
 * which the caller keeps for the next chunk.
 */
export function takeEvents(buffer: string): { texts: string[]; rest: string } {
  const events = buffer.split(/\r?\n\r?\n/)
  const rest = events.pop() ?? ""
  const texts: string[] = []
  for (const event of events) {
    for (const line of event.split(/\r?\n/)) {
      if (!line.startsWith("data:")) continue
      try {
        const value: unknown = JSON.parse(line.slice(5).trim())
        if (typeof value === "string") texts.push(value)
      } catch {
        // Not a text event; nothing to show.
      }
    }
  }
  return { texts, rest }
}
