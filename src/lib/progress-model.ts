/**
 * The progress data model and day arithmetic, with no storage and no DOM.
 *
 * Split out of progress.ts so the Worker can read synced progress (the weekly
 * plan reminders run the same buildPlan as the plan screen) without type-
 * checking browser storage code. progress.ts re-exports everything here, so
 * app imports are unchanged.
 */

export interface TopicStat {
  /** correct (fractional for PBQs) */
  c: number
  /** attempts */
  t: number
}

export interface ExamRecord {
  date: string
  scaled: number
  pct: number
}

/** Additive v2 field powering dashboard trends; absent in legacy data. */
export interface SessionRecord {
  date: string
  mode: "practice" | "exam" | "pbq"
  n: number
  correct: number
}

/**
 * Per-question history. Additive optional v3 field, absent from every blob
 * written before it shipped; `sessions?` is the precedent.
 *
 * A fixed tuple rather than an object because this syncs: JSON repeats every
 * key NAME per entry, so positions cost that once instead of per question
 * (~20 bytes vs ~36). The largest bank is 345 questions, so a fully swept exam
 * costs ~7KB against the worker's 512KB per-exam cap.
 *
 *   [0] right    cumulative correct
 *   [1] wrong    cumulative incorrect
 *   [2] lastDay  UTC day index of the last graded answer
 *   [3] box      Leitner box 1..5 (5 = retired)
 *
 * Readers must tolerate short tuples (`s[3] ?? 1`) so a fifth slot can be
 * appended later without a migration.
 */
export type QStat = [right: number, wrong: number, lastDay: number, box: number]

export interface ExamProgress {
  topics: Record<string, TopicStat>
  exams: ExamRecord[]
  seen: Record<string, number>
  sessions?: SessionRecord[]
  /** key = String(Question["id"]). MC only; PBQs are keyed by title, not id. */
  q?: Record<string, QStat>
  /**
   * Additive optional v4 fields (same contract as `sessions?`/`q?`: absent in
   * older blobs, presence-checked nowhere, survive sync untouched).
   *
   * examDate: the user's REAL exam date as an ISO "YYYY-MM-DD" — powers the
   * countdown on the exam home. passed/passedOn: a manual milestone the user
   * sets after passing the real exam; never inferred from practice scores.
   *
   * planStartedOn: the day a study plan was committed to, ISO "YYYY-MM-DD".
   * Set once and kept across date changes, so "started 3 weeks ago" stays
   * true. It exists because a plan built WITHOUT a date would otherwise leave
   * no trace at all — examDate alone cannot answer "do I have a plan?".
   */
  examDate?: string
  passed?: boolean
  passedOn?: string
  planStartedOn?: string
}

/** UTC day index. Same epoch arithmetic qotd.ts uses for the daily rotation. */
export const dayNumber = (t = Date.now()): number => Math.floor(t / 86_400_000)

/** "YYYY-MM-DD" -> UTC day index; NaN for junk input. */
export const dateToDay = (iso: string): number => Math.floor(Date.parse(`${iso}T00:00:00Z`) / 86_400_000)

export type ProgressAll = Record<string, ExamProgress>
