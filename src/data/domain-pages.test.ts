import { readFileSync } from "node:fs"
import { describe, expect, it } from "vitest"
import { DOMAIN_PAGES, DOMAIN_SOURCES } from "./domain-pages"
import { DOMAIN_PBQS, DOMAIN_SAMPLES } from "./domain-samples"
import { GUIDE_SAMPLES } from "./guide-samples"
import { EXAM_META } from "./meta"
import { DOMAIN_PAGE_SLUGS, DOMAIN_PATHS, KNOWN_PATHS, STUDY_PATHS, domainPagePath, isKnownPath, parseDomainPath, parseStudyPath } from "./routes"
import { allDomainPages, domainPageMeta } from "../lib/domain-page-meta"
import { domainFromSearch } from "../screens/DrillSetup"
import type { ExamDef } from "./types"

const bank = (id: string): ExamDef => {
  const src = readFileSync(new URL(`./${id}.ts`, import.meta.url), "utf8")
  const marker = "export const exam: ExamDef = "
  return JSON.parse(src.slice(src.indexOf(marker) + marker.length)) as ExamDef
}

const examIds = Object.keys(DOMAIN_PAGE_SLUGS)

describe("domain page registry", () => {
  it("has slugs, written content and generated samples for the same exams and domains", () => {
    expect(examIds.length).toBeGreaterThan(0)
    expect(Object.keys(DOMAIN_PAGES).sort()).toEqual([...examIds].sort())
    expect(Object.keys(DOMAIN_SAMPLES).sort()).toEqual([...examIds].sort())
    for (const id of examIds) {
      const domains = Object.keys(EXAM_META[id].domains).sort()
      expect(Object.keys(DOMAIN_PAGE_SLUGS[id]).sort(), id).toEqual(domains)
      expect(Object.keys(DOMAIN_PAGES[id]).sort(), id).toEqual(domains)
      expect(Object.keys(DOMAIN_SAMPLES[id]).sort(), id).toEqual(domains)
      expect(DOMAIN_SOURCES[id]?.url, id).toMatch(/^https:\/\//)
    }
    expect(allDomainPages().map(p => p.path)).toEqual([...DOMAIN_PATHS])
  })

  it("routes every page under its study hub and nothing else", () => {
    for (const path of DOMAIN_PATHS) {
      const parsed = parseDomainPath(path)
      expect(parsed, path).not.toBeNull()
      expect(domainPagePath(parsed!.examId, parsed!.domain)).toBe(path)
      expect(path.startsWith(`/study/${parsed!.examId}/`)).toBe(true)
      expect(isKnownPath(path), path).toBe(true)
      expect(isKnownPath(`${path}/`), path).toBe(true)
      expect(parseStudyPath(path), path).toBeNull()
      expect(KNOWN_PATHS.filter(p => p === path)).toHaveLength(1)
    }
    expect(new Set([...DOMAIN_PATHS, ...STUDY_PATHS]).size).toBe(DOMAIN_PATHS.length + STUDY_PATHS.length)
    for (const bad of ["/study/220-1201/nope", "/study/220-1202/networking", "/study/220-1201/networking/extra", "/study/220-1201//networking"]) {
      expect(parseDomainPath(bad), bad).toBeNull()
      expect(isKnownPath(bad), bad).toBe(false)
    }
    expect(domainPagePath("220-1201", 9)).toBeNull()
    expect(domainPageMeta("n10-009", 1)).toBeNull()
  })
})

describe("domain page copy", () => {
  const pages = allDomainPages()
  const textOf = (p: (typeof pages)[number]) => [
    p.title, p.description, p.heading, p.content.name, ...p.content.intro, ...p.content.covers,
    ...p.content.concepts.flatMap(c => [c.term, c.text]), ...p.content.traps, ...p.content.faq.flatMap(f => [f.q, f.a]),
  ]

  it("has complete, unique metadata", () => {
    for (const p of pages) {
      expect(p.title, p.path).toMatch(/ \| Cert900$/)
      expect(p.title.length, p.path).toBeLessThanOrEqual(65)
      expect(p.description.length, p.path).toBeLessThanOrEqual(160)
      expect(p.description, p.path).toContain(EXAM_META[p.examId].code)
      expect(p.content.intro.length, p.path).toBeGreaterThan(0)
      expect(p.content.covers.length, p.path).toBeGreaterThanOrEqual(4)
      expect(p.content.concepts.length, p.path).toBeGreaterThanOrEqual(6)
      expect(p.content.traps.length, p.path).toBeGreaterThanOrEqual(3)
      expect(p.content.faq.length, p.path).toBeGreaterThanOrEqual(3)
    }
    for (const key of ["title", "description", "heading"] as const) {
      expect(new Set(pages.map(p => p[key])).size, key).toBe(pages.length)
    }
  })

  it("follows the house style", () => {
    for (const p of pages) {
      for (const text of textOf(p)) {
        expect(text, p.path).not.toMatch(/[–—]/)
        expect(text, p.path).not.toMatch(/\b(actually|really|simply|just|completely)\b/i)
        expect(text, p.path).not.toMatch(/\d[\d,]*\s+(original\s+)?(practice\s+)?(questions|PBQs|labs)\b/i)
        expect(text, p.path).not.toMatch(/!/)
      }
    }
  })
})

describe("domain page samples", () => {
  it("shows real questions from the right domain that no guide shows", () => {
    for (const id of examIds) {
      const exam = bank(id)
      const onGuides = new Set(GUIDE_SAMPLES[id].map(q => q.id))
      const seen = new Set<number>()
      for (const [d, samples] of Object.entries(DOMAIN_SAMPLES[id])) {
        expect(samples.length, `${id} ${d}`).toBe(5)
        for (const s of samples) {
          const q = exam.questions.find(q => q.id === s.id)
          expect(q, `${id} #${s.id}`).toBeDefined()
          expect(q!.d).toBe(Number(d))
          expect([q!.x, q!.o, q!.a, q!.e]).toEqual([s.x, s.o, s.a, s.e])
          expect(onGuides.has(s.id), `${id} #${s.id} is on a guide`).toBe(false)
          expect(seen.has(s.id)).toBe(false)
          seen.add(s.id)
          expect([s.x, ...s.o, s.e].join(" ")).not.toMatch(/[–—]/)
        }
      }
    }
  })

  it("lists each lab under the domain of its topic", () => {
    for (const id of examIds) {
      const exam = bank(id)
      const listed = Object.values(DOMAIN_PBQS[id]).flat().map(p => p.title).sort()
      expect(listed).toEqual(exam.pbqs.map(p => p.title).sort())
      for (const [d, pbqs] of Object.entries(DOMAIN_PBQS[id])) {
        for (const p of pbqs) expect(exam.videos[exam.pbqs.find(x => x.title === p.title)!.t].d, p.title).toBe(Number(d))
      }
    }
  })
})

describe("drill domain from the URL", () => {
  const exam = { domains: { 1: "1.0 A", 2: "2.0 B" } }
  it("preselects a known domain and ignores anything else", () => {
    expect(domainFromSearch(exam, "?domain=2")).toBe(2)
    expect(domainFromSearch(exam, "")).toBe(0)
    expect(domainFromSearch(exam, "?domain=3")).toBe(0)
    expect(domainFromSearch(exam, "?domain=0")).toBe(0)
    expect(domainFromSearch(exam, "?domain=1.5")).toBe(0)
    expect(domainFromSearch(exam, "?domain=abc")).toBe(0)
  })
  it("links each page's practice button to its own domain", () => {
    for (const p of allDomainPages()) expect(p.drillHref).toBe(`/exam/${p.examId}/drill?domain=${p.domain}`)
  })
})
