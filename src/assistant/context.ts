import { EXAM_IDS } from "@/data/exam-ids"
import { GUIDE_PATHS } from "@/data/routes"

/**
 * Which exam the visitor is looking at, so the assistant can assume it. Kept
 * to the small route table (no exam metadata) because this runs on the static
 * guides, whose client script must stay tiny.
 */
const GUIDE_EXAM: Partial<Record<string, string>> = {
  [GUIDE_PATHS.aplus1]: "220-1201",
  [GUIDE_PATHS.aplus2]: "220-1202",
  [GUIDE_PATHS.nplus]: "n10-009",
  [GUIDE_PATHS.secplus]: "sy0-701",
  [GUIDE_PATHS.ccna]: "ccna-200-301",
  [GUIDE_PATHS.aif]: "aif-c01",
  [GUIDE_PATHS.clf]: "clf-c02",
  [GUIDE_PATHS.saa]: "saa-c03",
  [GUIDE_PATHS.az900]: "az-900",
  [GUIDE_PATHS.az104]: "az-104",
  [GUIDE_PATHS.sc900]: "sc-900",
}

export function examForPath(pathname: string): string | undefined {
  const m = /^\/(?:exam|study)\/([^/]+)/.exec(pathname)
  if (m && EXAM_IDS.includes(m[1])) return m[1]
  return GUIDE_EXAM[pathname.replace(/\/+$/, "") || "/"]
}

/** Quiz screens hide the launcher: timed exams stay realistic and the quiz nav stays clear. */
export function assistantHiddenOn(pathname: string): boolean {
  return /^\/exam\/[^/]+\/quiz\/?$/.test(pathname)
}
