import { AFFILIATE } from "./site"

/**
 * A recommended study guide per exam, shown as a SECONDARY option beside the
 * free video on the Results screen. The free resource always leads; a book is
 * the "prefer paper?" alternative, never the headline.
 *
 * Each entry is a human title plus the Amazon search query that finds its
 * current edition. We link to a tagged SEARCH results page rather than a fixed
 * product ASIN so the link never rots when a new edition ships (the SY0-701
 * guide alone has had several). Swap `query` for a specific product URL later
 * if a title converts well enough to be worth the maintenance.
 */
interface AmazonGuide {
  title: string
  query: string
}

export const STUDY_GUIDES: Record<string, AmazonGuide> = {
  "220-1201": { title: "CompTIA A+ Certification All-in-One Exam Guide (Meyers)", query: "CompTIA A+ 220-1201 study guide" },
  "220-1202": { title: "CompTIA A+ Certification All-in-One Exam Guide (Meyers)", query: "CompTIA A+ 220-1202 study guide" },
  "n10-009": { title: "CompTIA Network+ Study Guide (Sybex)", query: "CompTIA Network+ N10-009 study guide" },
  "sy0-701": { title: "CompTIA Security+ Study Guide (Sybex)", query: "CompTIA Security+ SY0-701 study guide" },
  "aif-c01": { title: "AWS Certified AI Practitioner Study Guide", query: "AWS Certified AI Practitioner AIF-C01 study guide" },
  "clf-c02": { title: "AWS Certified Cloud Practitioner Study Guide (Sybex)", query: "AWS Certified Cloud Practitioner CLF-C02 study guide" },
  "az-900": { title: "Microsoft Azure Fundamentals AZ-900 Exam Ref", query: "Microsoft Azure Fundamentals AZ-900 exam ref" },
}

export const AMAZON_DISCLOSURE = "As an Amazon Associate, cert900 earns from qualifying purchases."
export const AFFILIATE_DISCLOSURE = "Affiliate link: cert900 earns a commission if you buy, at no extra cost to you."
/** Site-wide footer wording: the footer is not itself a link, so it names what is. */
export const FOOTER_AFFILIATE_DISCLOSURE = "Some links to paid study resources are affiliate links. Cert900 earns a commission if you buy, at no extra cost to you."

/** Pearson / Cisco Press titles, linked through Rakuten when AFFILIATE.pearson has the exam. */
export const PEARSON_GUIDES: Record<string, string> = {
  "ccna-200-301": "CCNA 200-301 Official Cert Guide Library (Cisco Press)",
}

export interface StudyGuide {
  title: string
  url: string
  /** Which disclosure applies: Amazon's prescribed wording or the generic one. */
  source: "amazon" | "pearson"
}

/**
 * The recommended book for an exam, or null when nothing is configured.
 * A Pearson link (publisher's own store, 8%) beats the Amazon search link.
 */
export function studyGuideFor(examId: string): StudyGuide | null {
  const pearsonUrl = AFFILIATE.pearson[examId]
  if (pearsonUrl && PEARSON_GUIDES[examId]) return { title: PEARSON_GUIDES[examId], url: pearsonUrl, source: "pearson" }
  if (!AFFILIATE.amazonTag) return null
  const g = STUDY_GUIDES[examId]
  if (!g) return null
  const url = `https://www.amazon.com/s?k=${encodeURIComponent(g.query)}&tag=${encodeURIComponent(AFFILIATE.amazonTag)}`
  return { title: g.title, url, source: "amazon" }
}

/** True when any non-Amazon affiliate link is configured (footer disclosure gate). */
export function hasPartnerLinks(): boolean {
  return [AFFILIATE.measureUp, AFFILIATE.tutorialsDojo, AFFILIATE.pearson].some(m => Object.values(m).some(Boolean))
}

/**
 * A paid practice-test partner for this exam, or null.
 *
 * Split by vendor because the programs do not overlap: MeasureUp builds
 * Microsoft's official practice tests and sells CompTIA ones, Tutorials Dojo is
 * the AWS set people actually recommend. Cisco has no practice-test partner:
 * Boson is the name worth recommending for CCNA and it has no affiliate
 * program. The CCNA recommendation is the Cisco Press book instead
 * (studyGuideFor), because pointing at a worse product for a commission is how
 * a free site loses the trust that makes it worth visiting.
 *
 * Only the Microsoft note says "official": CompTIA's own official practice
 * product is CertMaster, and nothing confirms CompTIA endorses MeasureUp's.
 */
export function practiceOffer(vendor: string, examId: string): { title: string; note: string; url: string } | null {
  const measureUp = AFFILIATE.measureUp[examId]
  if (vendor === "azure" && measureUp) {
    return { title: "MeasureUp practice tests", note: "Microsoft's official practice tests, built by MeasureUp.", url: measureUp }
  }
  if (vendor === "comptia" && measureUp) {
    return { title: "MeasureUp practice tests", note: "Timed practice tests in the exam format.", url: measureUp }
  }
  const dojo = AFFILIATE.tutorialsDojo[examId]
  if (vendor === "aws" && dojo) {
    return { title: "Tutorials Dojo practice exams", note: "Long-form AWS practice sets with detailed answer breakdowns.", url: dojo }
  }
  return null
}
