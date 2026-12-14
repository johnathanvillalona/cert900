import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"
import { GUIDE_EXAMS, GUIDE_META } from "@/data/guide-meta"
import { EXAM_META } from "@/data/meta"
import { GUIDE_PBQS } from "@/data/guide-samples"
import { GUIDE_KEYS, type GuideKey } from "@/data/routes"
import * as Guides from "./Guides"
import * as Info from "./InfoPages"

// Exercise the actual page trees used by the prerenderer, including the PBQ
// overview where misplaced StudyPath calls previously accumulated unnoticed.
const pages = {
  aplus: Guides.APlusGuide, aplus1: Guides.APlusCore1Guide, aplus2: Guides.APlusCore2Guide,
  nplus: Guides.NPlusGuide, secplus: Guides.SecplusGuide, pbq: Guides.PbqGuide,
  aif: Guides.AifGuide, clf: Guides.ClfGuide, az900: Guides.Az900Guide,
  sc900: Guides.Sc900Guide, ccna: Guides.CcnaGuide, az104: Guides.Az104Guide, saa: Guides.SaaGuide,
  hub: Info.HubPage, scores: Info.ScoresPage, order: Info.OrderPage, method: Info.MethodPage,
  ports: Info.PortsPage, ccnacli: Info.CcnaCliPage, cables: Info.CablesPage, cloudsvc: Info.CloudSvcPage,
  subnet: Info.SubnetPage, secacronyms: Info.SecAcronymsPage, resources: Info.ResourcesPage,
} satisfies Record<GuideKey, () => React.JSX.Element>

const text = (html: string) => html.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim()
const decode = (html: string) => html.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&")

describe("static guide instructional content", () => {
  it("covers every prerendered guide", () => {
    expect(Object.keys(pages).sort()).toEqual([...GUIDE_KEYS].sort())
  })

  for (const key of GUIDE_KEYS) {
    it(`${key}: renders one relevant study path, unique headings and intact instructions`, () => {
      const html = renderToStaticMarkup(createElement(pages[key]))
      const headings = [...html.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/g)].map(m => text(m[1]))
      expect(new Set(headings).size, `${GUIDE_META[key].path}: duplicate headings`).toBe(headings.length)
      const studyPaths = [...html.matchAll(/<section><h2\b[^>]*>Prepare for the exam<\/h2>[\s\S]*?<\/section>/g)]
      const primaryExam = GUIDE_EXAMS[key][0]
      expect(studyPaths, `${key}: section belongs only on exam guides`).toHaveLength(primaryExam ? 1 : 0)
      if (primaryExam) {
        const exam = EXAM_META[primaryExam]
        const instructions = text(studyPaths[0][0])
        expect(instructions).toContain(`${exam.examMC} questions`)
        expect(instructions).toContain(`${exam.examMinutes} minutes`)
        expect(instructions).toContain(`${exam.scale.max}-point scale and a ${exam.scale.pass} practice threshold`)
        expect(instructions).toContain("not an official result or a prediction of passing")
        expect(instructions).toContain(`${Object.keys(exam.videos).length} topics`)
        expect(studyPaths[0][0].match(/<li>/g)).toHaveLength(5)
        for (const step of ["Practice your weakest domains.", "Work through your review list.", "Watch the video for each topic you miss."]) {
          expect(instructions.split(step)).toHaveLength(2)
        }
      }
    })
  }

  it("puts a no-script daily-question signup on every exam guide and nowhere else", () => {
    for (const key of GUIDE_KEYS) {
      const html = renderToStaticMarkup(createElement(pages[key]))
      const forms = html.match(/<form[^>]*>/g) ?? []
      if (!GUIDE_EXAMS[key][0]) {
        expect(forms, `${key}: reference pages carry no signup`).toEqual([])
        continue
      }
      expect(forms, key).toHaveLength(1)
      expect(forms[0]).toContain('method="post"')
      expect(forms[0]).toContain('action="/api/newsletter/subscribe"')
      expect(html, key).toContain(`<input type="hidden" name="return" value="${GUIDE_META[key].path}"/>`)
      const email = html.match(/<input[^>]*name="email"[^>]*\/>/)?.[0] ?? ""
      expect(email).toContain('type="email"')
      expect(email).toContain('required=""')
      // The bot trap sits off-screen, out of the tab order and away from screen readers.
      const trap = html.match(/<div class="absolute -left-\[9999px\][^"]*" aria-hidden="true"><label>Leave this field empty (<input[^>]*\/>)/)?.[1] ?? ""
      expect(trap).toContain('name="nl_extra"')
      expect(trap).toContain('tabindex="-1"')
      // Without JavaScript, the Worker's redirect target reveals one of these through :target.
      for (const id of ["newsletter-sent", "newsletter-error"]) expect(html).toMatch(new RegExp(`id="${id}"[^>]*class="[^"]*hidden[^"]*target:block`))
    }
  })

  it("showcases the four real PBQ workspaces without changing the six interaction types", () => {
    const html = renderToStaticMarkup(<Guides.PbqGuide />)
    for (const name of ["Windows DHCP Command Prompt", "Network+ Edge ACL", "Windows Defender Firewall", "Provision the Sales Workstation"]) {
      expect(html).toContain(name)
    }
    expect(html.match(/data-testid="pbq-preview"/g)).toHaveLength(4)
    expect(html.match(/aria-label="Enlarge [^"<>]+ screenshot"/g)).toHaveLength(4)
    expect(html).toContain("Tap or click the screenshot to enlarge; use Back to return.")
    for (const id of ["dhcp", "network-acl", "windows-firewall", "workstation"]) {
      expect(html).toContain(`src="/pbq-previews/${id}.png"`)
    }
    for (const kind of ["Simulated terminal", "Configuration panels", "Network diagram hotspots", "Drag-to-connect cabling", "Matching", "Ordering"]) {
      expect(html).toContain(kind)
    }
    expect(html).toContain("noninteractive previews")
    expect(html).toContain("not official CompTIA questions")
    expect(html).toContain("instructional rubrics, not proprietary exam scoring")
    expect(html).toContain('href="/pbq/CREDITS.md"')
    expect(html).not.toContain("most CompTIA candidates lose points")
    expect(html).not.toContain("most free practice sites")
    expect(html).not.toContain("the same way CompTIA says PBQs are graded")
    for (const id of ["220-1201", "220-1202", "n10-009"]) {
      expect(html).toContain(`href="/study/${id}"`)
      expect(html).toContain(`href="/exam/${id}"`)
    }
  })

  it("lists every PBQ Lab scenario by exam, Security+ and CCNA included", () => {
    const html = renderToStaticMarkup(<Guides.PbqGuide />)
    const page = decode(text(html))
    const exams = { "220-1201": "a-plus-core-1", "220-1202": "a-plus-core-2", "n10-009": "network-plus", "sy0-801": "security-plus-v8", "sy0-701": "security-plus", "ccna-200-301": "ccna" }
    expect(html.match(/data-testid="pbq-scenarios"/g)).toHaveLength(Object.keys(exams).length)
    for (const [id, anchor] of Object.entries(exams)) {
      expect(html).toContain(`id="${anchor}"`)
      expect(html).toContain(`href="/exam/${id}"`)
      expect(html).toContain(`href="/study/${id}"`)
      expect(GUIDE_PBQS[id].length, id).toBeGreaterThan(0)
      for (const { title } of GUIDE_PBQS[id]) expect(page, `${id}: ${title}`).toContain(title)
    }
    // The CompTIA cards jump to their scenario lists; CCNA is listed, not carded.
    for (const anchor of ["a-plus-core-1", "a-plus-core-2", "network-plus", "security-plus-v8", "security-plus"]) expect(html).toContain(`href="#${anchor}"`)
    expect(html).not.toContain('href="#ccna"')
    expect(page).toContain("They follow the SY0-701 objectives.")
  })

  it("links each PBQ exam guide to its own scenario list on the PBQ page", () => {
    const pbq = renderToStaticMarkup(<Guides.PbqGuide />)
    const expected: Partial<Record<GuideKey, string[]>> = {
      aplus: ["a-plus-core-1"], aplus1: ["a-plus-core-1"], aplus2: ["a-plus-core-2"], nplus: ["network-plus"],
      secplus: ["security-plus-v8", "security-plus"], ccna: ["ccna"],
    }
    for (const [key, anchors] of Object.entries(expected) as [GuideKey, string[]][]) {
      const html = renderToStaticMarkup(createElement(pages[key]))
      const links = [...html.matchAll(/href="\/comptia-pbq-practice#([a-z0-9-]+)"/g)].map(m => m[1])
      expect(links, key).toEqual(anchors)
      for (const anchor of anchors) expect(pbq).toContain(`id="${anchor}"`)
    }
  })

  it("compares SY0-701 and SY0-801 with CompTIA's published dates and weights", () => {
    const html = renderToStaticMarkup(<Guides.SecplusGuide />)
    const section = html.match(/<section id="sy0-701-or-sy0-801"[\s\S]*?<\/section>/)?.[0] ?? ""
    const body = decode(text(section))
    expect(body).toContain("SY0-701 or SY0-801?")
    for (const date of ["November 17, 2026", "June 11, 2027", "August 13, 2027"]) expect(body).toContain(date)
    expect(body).toContain("a maximum of 90 questions, a 90-minute time limit, and a passing score of 750")
    const rows = [...section.matchAll(/<tr class="border-b">([\s\S]*?)<\/tr>/g)].map(m => decode(text(m[1])))
    expect(rows).toEqual([
      "1.0 General Security Concepts12%16%",
      "2.0 Threats, Vulnerabilities, and MitigationsSY0-801: Threats, Vulnerabilities, and Attacks22%24%",
      "3.0 Security Architecture18%19%",
      "4.0 Security Operations28%27%",
      "5.0 Security Program Management and Oversight20%14%",
    ])
    expect(section).toContain('href="https://www.comptia.org/en-us/certifications/security/v8/"')
    // Both versions have practice; the page names both and says what SY0-801 practice lacks.
    expect(GUIDE_META.secplus.title).toContain("SY0-801")
    expect(GUIDE_META.secplus.title).toContain("SY0-701")
    expect(GUIDE_META.secplus.faq[0][0]).toBe("Should I take SY0-701 or SY0-801?")
    expect(body).toContain("Cert900's SY0-801 practice does not yet cover every topic new in V8")
    expect(body).not.toContain("no PBQs")
  })

  it("links practice for both Security+ versions and explains the SY0-701 stand-in videos", () => {
    const html = renderToStaticMarkup(<Guides.SecplusGuide />)
    expect(html).toMatch(/href="\/exam\/sy0-801"[^>]*data-testid="guide-cta"/)
    expect(html).toMatch(/href="\/exam\/sy0-701"[^>]*data-testid="guide-cta-701"/)
    const v8 = decode(text(html.match(/<p[^>]*data-testid="secplus-v8-practice"[\s\S]*?<\/p>/)?.[0] ?? ""))
    expect(v8).toContain(`${EXAM_META["sy0-801"].examMC} questions and ${EXAM_META["sy0-801"].examPBQ} performance-based questions in ${EXAM_META["sy0-801"].examMinutes} minutes`)
    expect(EXAM_META["sy0-801"].examPBQ).toBeGreaterThan(0)
    expect(v8).toContain("link the matching SY0-701 video until the new one is published")
    expect(GUIDE_EXAMS.secplus).toEqual(["sy0-801", "sy0-701"])
  })

  it("gives the A+ overview its own exam rules and samples, apart from the Core 1 and Core 2 pages", () => {
    const html = renderToStaticMarkup(<Guides.APlusGuide />)
    const section = html.match(/<section data-testid="aplus-both-exams"[\s\S]*?<\/section>/)?.[0] ?? ""
    const body = decode(text(section))
    expect(body).toContain("Taking both exams")
    expect(body).toContain("CompTIA lets you take Core 1 and Core 2 in any order")
    expect(body).toContain("pair 220-1201 with 220-1202")
    expect(body).toContain("March 25, 2025")
    expect(body).toContain("12 months of hands-on experience in an IT support role")
    expect(section).toContain('href="https://www.comptia.org/en-us/certifications/a/"')
    expect(GUIDE_META.aplus.faq[0][0]).toBe("Do I have to take A+ Core 1 before Core 2?")

    const questions = (page: React.ReactElement) =>
      [...renderToStaticMarkup(page).matchAll(/data-testid="guide-sample-question"[^>]*>([\s\S]*?)<\/p>/g)].map(m => m[1])
    const overview = questions(<Guides.APlusGuide />)
    expect(overview).toHaveLength(8)
    for (const core of [<Guides.APlusCore1Guide key="1" />, <Guides.APlusCore2Guide key="2" />]) {
      const coreQuestions = questions(core)
      expect(coreQuestions).toHaveLength(8)
      expect(overview.filter(q => coreQuestions.includes(q))).toEqual([])
    }
  })

  it("labels derived domain percentages as instructional allocations without inventory counts", () => {
    const html = renderToStaticMarkup(<Guides.Az900Guide />)
    expect(html).toContain("Practice allocation")
    expect(html).toContain("Percentages are Cert900’s practice allocations.")
    expect(html).not.toContain("Illustrative count")
    expect(html).not.toMatch(/about \d+<\/td>/)
    expect(html).not.toContain(">Exam weight<")
    expect(html).not.toContain(">Questions here<")
    for (const share of Object.values(EXAM_META["az-900"].examSplit)) {
      expect(html).toContain(`${Math.round(share * 100)}%`)
    }
  })
})
