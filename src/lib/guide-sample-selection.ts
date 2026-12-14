import { GUIDE_SAMPLES, type GuideSample } from "../data/guide-samples"

/** How many samples a single-exam guide shows (tools/gen-meta.mjs SAMPLES_PER_EXAM). */
export const SINGLE_EXAM_SAMPLES = 8

/**
 * Select the public guide samples in the same order for HTML and structured
 * data. Multi-exam guides alternate between exams instead of filling the
 * limit from the first exam.
 *
 * A guide that covers several exams (the A+ overview) takes each exam's extra
 * samples past the first eight, so it never repeats a question shown on that
 * exam's own guide. While the A+ overview repeated half of the Core 1 and
 * Core 2 samples, Search Console listed both core guides as crawled but not
 * indexed. An exam without extras falls back to its first samples.
 */
export function selectGuideSamples(
  examIds: readonly string[],
  limit = SINGLE_EXAM_SAMPLES,
): { examId: string; sample: GuideSample }[] {
  const combined = examIds.length > 1
  const lanes = examIds.map((examId) => {
    const all = GUIDE_SAMPLES[examId] ?? []
    const start = combined && all.length > SINGLE_EXAM_SAMPLES ? SINGLE_EXAM_SAMPLES : 0
    return all.slice(start).map((sample) => ({ examId, sample }))
  })
  const selected: { examId: string; sample: GuideSample }[] = []
  for (let index = 0; selected.length < limit; index++) {
    let added = false
    for (const lane of lanes) {
      if (selected.length >= limit) break
      if (index < lane.length) {
        selected.push(lane[index])
        added = true
      }
    }
    if (!added) break
  }
  return selected
}
