import { EXAM_META } from "../data/meta"
import { DOMAIN_PAGES, type DomainPageContent } from "../data/domain-pages"
import { DOMAIN_PAGE_SLUGS, domainPagePath, examPath } from "../data/routes"

export interface DomainPageMeta {
  readonly examId: string
  readonly domain: number
  readonly path: string
  readonly title: string
  readonly description: string
  readonly heading: string
  /** Topic drill with this domain chosen. */
  readonly drillHref: string
  readonly content: DomainPageContent
}

/** Everything a domain page needs to render and describe itself, or null when no page exists. */
export function domainPageMeta(examId: string, domain: number): DomainPageMeta | null {
  const path = domainPagePath(examId, domain)
  const content = DOMAIN_PAGES[examId]?.[domain]
  const exam = EXAM_META[examId]
  if (!path || !content || !exam) return null
  return {
    examId,
    domain,
    path,
    title: content.metaTitle,
    description: content.description,
    heading: `${exam.cert} ${exam.name} ${content.name}`.replace(/\s+/g, " ").trim(),
    drillHref: `${examPath(examId, "drill")}?domain=${domain}`,
    content,
  }
}

/** Every domain page in route-table order. */
export function allDomainPages(): DomainPageMeta[] {
  return Object.entries(DOMAIN_PAGE_SLUGS).flatMap(([examId, slugs]) =>
    Object.keys(slugs).map(d => {
      const meta = domainPageMeta(examId, Number(d))
      if (!meta) throw new Error(`Domain page ${examId} ${d} has a slug but no content`)
      return meta
    }),
  )
}
