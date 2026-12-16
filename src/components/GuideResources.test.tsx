import { describe, it, expect, vi } from "vitest"
import { renderToStaticMarkup } from "react-dom/server"
import { GUIDE_PATHS } from "@/data/routes"

/**
 * Rendered with renderToStaticMarkup exactly like tools/prerender.tsx does it,
 * so what these tests see is what ships in the static HTML.
 *
 * The AFFILIATE config is mocked FILLED because the interesting failures only
 * exist once affiliates are live: a block appearing on a page that must not
 * carry one, or a tagged link shipping without its disclosure. (The all-empty
 * default renders nothing everywhere, which the first test pins.)
 */
vi.mock("@/lib/site", async (importOriginal) => {
  const real = await importOriginal<typeof import("@/lib/site")>()
  return {
    ...real,
    AFFILIATE: {
      amazonTag: "cert900test-20",
      measureUp: {
        "220-1201": "https://measureup.example/comptia#u1",
        "220-1202": "https://measureup.example/comptia#u1",
        "n10-009": "https://measureup.example/n10-009#u1",
        "sy0-701": "https://measureup.example/sy0-701#u1",
        "az-900": "https://measureup.example/az-900#u1",
      },
      tutorialsDojo: { "saa-c03": "https://tutorialsdojo.example/saa/ref/1" },
      pearson: { "ccna-200-301": "https://pearson.example/ccna" },
    },
  }
})

const { GuideResources } = await import("@/components/GuideResources")
const html = (path: string) => renderToStaticMarkup(<GuideResources path={path} />)

describe("guide resources block", () => {
  /**
   * The shipped config (src/lib/site.ts): MeasureUp and Tutorials Dojo are
   * live, Pearson and Amazon are empty. Every partner link must point at the
   * real programs, carry its tracking id, and CCNA must stay empty until the
   * Pearson link is switched on.
   */
  it("ships only real, tracked partner links with the live config", async () => {
    vi.resetModules()
    vi.doUnmock("@/lib/site")
    const fresh = await import("@/components/GuideResources")
    const render = (path: string) => renderToStaticMarkup(<fresh.GuideResources path={path} />)
    for (const key of ["pbq", "hub", "scores", "order"] as const) {
      expect(render(GUIDE_PATHS[key]), key).toBe("")
    }
    // CCNA has no practice-test partner, so it shows the Cisco Press book through Rakuten.
    const ccna = render(GUIDE_PATHS.ccna)
    expect(ccna).toMatch(/href="https:\/\/click\.linksynergy\.com\/deeplink\?id=\/fN2bKtwIAc&amp;mid=24808&amp;murl=https%3A%2F%2Fwww\.informit\.com%2Fstore%2F[^"]+"[^>]*rel="noopener noreferrer sponsored"/)
    expect(ccna).toContain("Affiliate link: cert900 earns a commission")
    expect(ccna).not.toContain("As an Amazon Associate")
    for (const key of ["aplus", "nplus", "secplus", "az900"] as const) {
      expect(render(GUIDE_PATHS[key]), key).toMatch(/href="https:\/\/www\.measureup\.com\/[^"]+#u276"/)
    }
    expect(render(GUIDE_PATHS.saa)).toMatch(/href="https:\/\/portal\.tutorialsdojo\.com\/courses\/[^"]+\/ref\/392954"/)
    expect(render(GUIDE_PATHS.nplus)).not.toContain("As an Amazon Associate")
    vi.resetModules()
  })

  it("renders offers on exam guides once configured", () => {
    const nplus = html(GUIDE_PATHS.nplus)
    expect(nplus).toContain("measureup.example")
    expect(nplus).toContain("Sybex")

    const saa = html(GUIDE_PATHS.saa)
    expect(saa).toContain("tutorialsdojo.example/saa")
    expect(saa).not.toContain("measureup.example")
  })

  it("links each exam guide to its own product page", () => {
    expect(html(GUIDE_PATHS.nplus)).toContain("measureup.example/n10-009")
    expect(html(GUIDE_PATHS.secplus)).toContain("measureup.example/sy0-701")
    expect(html(GUIDE_PATHS.secplus)).not.toContain("measureup.example/n10-009")
  })

  /** MeasureUp builds Microsoft's official tests; nothing says CompTIA endorses its CompTIA ones. */
  it("calls only the Microsoft practice tests official", () => {
    expect(html(GUIDE_PATHS.az900)).toContain("official practice tests")
    expect(html(GUIDE_PATHS.nplus)).not.toMatch(/official practice/i)
    expect(html(GUIDE_PATHS.secplus)).not.toMatch(/official practice/i)
  })

  /** CCNA has no practice-test partner, but the Cisco Press guide is the book worth naming. */
  it("recommends the Cisco Press guide on the CCNA page with the generic disclosure", () => {
    const ccna = html(GUIDE_PATHS.ccna)
    expect(ccna).toContain("pearson.example/ccna")
    expect(ccna).toContain("Official Cert Guide")
    expect(ccna).toContain("earns a commission")
    expect(ccna).not.toContain("As an Amazon Associate")
    expect(ccna).not.toContain("measureup.example")
  })

  /**
   * Never on: the PBQ overview and info pages (no exam). An empty section
   * header with nothing under it would be worse than nothing.
   */
  it("renders nothing on pages that must not carry it, even fully configured", () => {
    for (const key of ["pbq", "hub", "scores", "order"] as const) {
      expect(html(GUIDE_PATHS[key]), key).toBe("")
    }
  })

  /** The A+ hub covers both cores: one vendor offer, one deduped book. */
  it("dedupes the A+ hub to one offer and one book", () => {
    const out = html(GUIDE_PATHS.aplus)
    expect(out.match(/measureup\.example/g)?.length).toBe(1)
    expect(out.match(/All-in-One/g)?.length).toBe(1)
  })

  /**
   * The prerendered pages have no SiteFooter, so if the disclosure is not in
   * the block itself it is nowhere on the indexed page. FTC + Amazon both
   * require it alongside the links.
   */
  it("ships the disclosures inline with the links", () => {
    const out = html(GUIDE_PATHS.secplus)
    expect(out).toContain("earns a commission")
    expect(out).toContain("As an Amazon Associate")
    // And every link is marked as paid for crawlers.
    const links = out.match(/<a\s[^>]*href="https?:\/\/[^"]*"[^>]*>/g) ?? []
    expect(links.length).toBeGreaterThan(0)
    for (const a of links) expect(a, a).toContain("sponsored")
  })
})
