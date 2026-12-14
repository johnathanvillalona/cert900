/**
 * Questions other screens hand to the study assistant (for example "Ask about
 * this question" on exam results). Kept apart from panel.ts so the screens can
 * build a question without pulling in the lazy panel chunk.
 */

/** Longest message the panel sends; worker/chat.ts CHAT_INPUT.maxUserChars must match. */
export const MAX_USER_CHARS = 800

const ANSWER_CHARS = 200

function clip(text: string, max: number): string {
  const t = text.replace(/\s+/g, " ").trim()
  return t.length <= max ? t : `${t.slice(0, Math.max(0, max - 1)).trimEnd()}…`
}

/**
 * The message behind "Ask about this question": the exam, the question, the
 * learner's answer and the correct one. Answers are clipped first; the question
 * gets whatever room is left, so the whole message always fits the limit.
 */
export function missedQuestionPrompt(p: { exam: string; question: string; chosen: string | null; correct: string }): string {
  const chosen = p.chosen ? clip(p.chosen, ANSWER_CHARS) : null
  const lines = (question: string) => [
    `I missed this ${p.exam} practice question.`,
    "",
    `Question: ${question}`,
    `My answer: ${chosen ?? "none (I didn't answer it)"}`,
    `Correct answer: ${clip(p.correct, ANSWER_CHARS)}`,
    "",
    chosen ? "Explain why the correct answer is right and why mine is wrong." : "Explain why the correct answer is right.",
  ].join("\n")
  const room = MAX_USER_CHARS - lines("").length
  return lines(clip(p.question, room))
}
