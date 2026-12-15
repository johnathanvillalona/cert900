import { BookOpen, Check, ExternalLink, FlaskConical, Play, Target } from "lucide-react"
import { EXAM_META } from "@/data/meta"
import { DOMAIN_PAGES_REVIEWED_ON, DOMAIN_SOURCES } from "@/data/domain-pages"
import { DOMAIN_PBQS, DOMAIN_SAMPLES } from "@/data/domain-samples"
import { DOMAIN_PAGE_SLUGS, examPath, studyPath } from "@/data/routes"
import { VENDOR_FORMATS } from "@/data/vendors"
import { StaticContentShell } from "@/components/StaticContentShell"
import { domainPageMeta } from "@/lib/domain-page-meta"
import { PBQ_KIND_LABELS } from "@/lib/pbq-kinds"
import { standInLabel } from "@/lib/video-stand-in"

const linkStyle = "flex min-h-11 items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2"
const h2 = "font-heading text-2xl font-semibold tracking-tight"

function videoProvider(url: string) {
  const hostname = new URL(url).hostname.replace(/^www\./, "")
  return hostname === "youtube.com" || hostname === "youtu.be" ? "YouTube" : hostname === "professormesser.com" ? "Professor Messer" : hostname
}

function reviewedOn(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })
}

/** Build-time only, like the Study Hubs: complete native links and details that work without JavaScript. */
export function DomainPage({ examId, domain }: { examId: string; domain: number }) {
  const meta = domainPageMeta(examId, domain)
  if (!meta) throw new Error(`Unknown domain page: ${examId} ${domain}`)
  const exam = EXAM_META[examId]
  const { content } = meta
  const samples = DOMAIN_SAMPLES[examId]?.[domain] ?? []
  const pbqs = DOMAIN_PBQS[examId]?.[domain] ?? []
  const videos = Object.values(exam.videos).filter(video => video.d === domain)
  const others = Object.keys(DOMAIN_PAGE_SLUGS[examId] ?? {}).map(Number).filter(d => d !== domain)
    .map(d => domainPageMeta(examId, d)!)
  const source = DOMAIN_SOURCES[examId]
  const allocation = Math.round((exam.examSplit[domain] ?? 0) * 100)
  const sections: [string, string][] = [
    ["#covers", "What it covers"],
    ["#concepts", "Key concepts"],
    ["#samples", "Sample questions"],
    ...(pbqs.length > 0 ? [["#labs", "Labs"] as [string, string]] : []),
    ["#videos", "Videos"],
    ["#faq", "FAQ"],
  ]

  return <StaticContentShell>
    <main id="main" data-testid="domain-page" data-exam-id={examId} data-domain={domain} className="guide-prose min-w-0">
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
        <a href="/" className="inline-flex min-h-11 items-center underline-offset-4 hover:text-brand hover:underline">All certifications</a>
        <span aria-hidden="true">/</span>
        <a href={studyPath(examId)} className="inline-flex min-h-11 items-center underline-offset-4 hover:text-brand hover:underline">{exam.code} Study Hub</a>
        <span aria-hidden="true">/</span><span aria-current="page">{content.name}</span>
      </nav>

      <header className="rounded-xl border bg-card p-5 sm:p-8">
        <p className="text-sm font-medium text-brand"><span className="font-mono">{exam.code}</span> domain {domain}.0</p>
        <h1 className="font-heading mt-3 max-w-3xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl">{meta.heading.replace(exam.name, exam.name.replace(/ /g, "\u00a0"))}</h1>
        {content.intro.map(p => <p key={p} className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">{p}</p>)}
        <dl className="mt-5 grid max-w-2xl gap-x-6 gap-y-2 text-sm sm:grid-cols-[auto_1fr]">
          <dt className="font-semibold">Exam</dt><dd className="text-muted-foreground">{exam.cert} {exam.name} (<span className="font-mono">{exam.code}</span>)</dd>
          <dt className="font-semibold">Domain</dt><dd className="text-muted-foreground">{domain}.0 {content.name}</dd>
          <dt className="font-semibold">Practice allocation</dt><dd data-testid="domain-allocation" className="text-muted-foreground">{allocation}% of the questions on a Cert900 practice exam</dd>
        </dl>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a href={meta.drillHref} data-testid="domain-drill" className={`${linkStyle} justify-center bg-primary text-primary-foreground hover:bg-primary/90`}>
            <Target className="size-4 shrink-0" aria-hidden="true" />Practice this domain
          </a>
          <a href={studyPath(examId)} data-testid="domain-hub" className={`${linkStyle} justify-center border hover:bg-accent`}>
            <BookOpen className="size-4 shrink-0" aria-hidden="true" />Open the study hub
          </a>
        </div>
      </header>

      <nav aria-label="On this page" className="my-6 flex flex-wrap gap-2 border-b pb-4">
        {sections.map(([href, label]) => <a key={href} href={href} className={`${linkStyle} text-brand hover:bg-accent`}>{label}</a>)}
      </nav>

      <section id="covers" aria-labelledby="covers-title" className="scroll-mt-4">
        <h2 id="covers-title" className={h2}>What this domain covers</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed">
          {content.covers.map(item => <li key={item}>{item}</li>)}
        </ul>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          This is a summary in our own words. For the full objectives, see the <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-brand underline underline-offset-4">{source.title}<span className="sr-only"> (opens in a new tab)</span></a>.
        </p>
      </section>

      <section id="concepts" aria-labelledby="concepts-title" className="mt-10 scroll-mt-4">
        <h2 id="concepts-title" className={h2}>Key concepts</h2>
        <dl className="mt-4 grid gap-3 sm:grid-cols-2">
          {content.concepts.map(c => <div key={c.term} data-testid="domain-concept" className="min-w-0 rounded-lg border bg-card p-4">
            <dt className="font-semibold">{c.term}</dt>
            <dd className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{c.text}</dd>
          </div>)}
        </dl>
        <h3 className="font-heading mt-8 text-xl font-semibold">Common mistakes</h3>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          {content.traps.map(t => <li key={t}>{t}</li>)}
        </ul>
      </section>

      <section id="samples" aria-labelledby="samples-title" className="mt-10 scroll-mt-4">
        <h2 id="samples-title" className={h2}>Sample questions</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">These come from the {content.name} questions in the {exam.code} practice bank and do not appear on the {exam.cert} guides.</p>
        <div className="mt-4 flex flex-col gap-4">
          {samples.map((q, n) => <div key={q.id} data-testid="domain-sample" className="rounded-lg border bg-card p-5">
            <p className="text-sm text-muted-foreground">Question {n + 1} · {q.topic}</p>
            <p data-testid="domain-sample-question" className="mt-2 font-medium leading-snug">{q.x}</p>
            <ol className="mt-3 flex flex-col gap-1.5 text-sm">
              {q.o.map((o, i) => <li key={i} className="flex items-start gap-2.5 rounded-md border px-3 py-2">
                <span className="flex size-5 shrink-0 items-center justify-center rounded-sm border text-xs font-semibold">{"ABCD"[i]}</span>
                {o}
              </li>)}
            </ol>
            <details className="group mt-3">
              <summary className="cursor-pointer list-none font-medium text-brand underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden">Show answer and explanation</summary>
              <div className="mt-2 rounded-md border border-success/50 bg-success/10 p-3 text-sm">
                <p data-testid="domain-sample-answer" className="flex items-center gap-1.5 font-semibold text-success">
                  <Check className="size-4" strokeWidth={2.5} aria-hidden="true" /> {"ABCD"[q.a]}. {q.o[q.a]}
                </p>
                <p className="mt-1 text-muted-foreground">{q.e}</p>
              </div>
            </details>
          </div>)}
        </div>
        <a href={meta.drillHref} className={`${linkStyle} mt-5 w-fit border hover:bg-accent`}>
          <Target className="size-4 shrink-0 text-brand" aria-hidden="true" />Practice more {content.name} questions
        </a>
      </section>

      {pbqs.length > 0 && <section id="labs" aria-labelledby="labs-title" className="mt-10 scroll-mt-4">
        <h2 id="labs-title" className={h2}>Labs for this domain</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Performance-based practice in the {VENDOR_FORMATS[exam.vendor].labTitle}. Open the exam menu and choose the lab to try them.</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {PBQ_KIND_LABELS.flatMap(([kind, label]) => pbqs.filter(p => p.kind === kind).map(p =>
            <li key={p.title} data-testid="domain-lab" className="flex min-w-0 items-start gap-3 rounded-md border px-3 py-3">
              <FlaskConical className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
              <span className="min-w-0"><span className="block break-words text-sm font-medium">{p.title}</span><span className="mt-1 block text-sm text-muted-foreground">{label}</span></span>
            </li>))}
        </ul>
        <a href={examPath(examId)} className={`${linkStyle} mt-5 w-fit border hover:bg-accent`}>
          <FlaskConical className="size-4 shrink-0 text-brand" aria-hidden="true" />Open the {exam.code} practice menu
        </a>
      </section>}

      <section id="videos" aria-labelledby="videos-title" className="mt-10 scroll-mt-4">
        <h2 id="videos-title" className={h2}>Video lessons</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Free lessons on an external site. They open in a new tab.</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {videos.map(video => <li key={video.u} className="min-w-0">
            <a href={video.u} data-testid="domain-video" target="_blank" rel="noopener noreferrer"
              className="flex h-full min-h-16 items-start gap-3 rounded-md border px-3 py-3 hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2">
              <Play className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
              <span className="min-w-0 flex-1"><span className="block break-words text-sm font-medium">{video.n}</span><span className="mt-1 block text-sm text-muted-foreground">{videoProvider(video.u)} · {standInLabel(video) ?? "External video"}<span className="sr-only">, opens in a new tab</span></span></span>
              <ExternalLink className="mt-0.5 size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
            </a>
          </li>)}
        </ul>
      </section>

      <section id="faq" aria-labelledby="faq-title" className="mt-10 scroll-mt-4">
        <h2 id="faq-title" className={h2}>Frequently asked questions</h2>
        <div className="mt-4 flex flex-col gap-5">
          {content.faq.map(f => <div key={f.q}>
            <h3 className="font-heading text-lg font-semibold">{f.q}</h3>
            <p className="mt-1.5 leading-relaxed text-muted-foreground">{f.a}</p>
          </div>)}
        </div>
      </section>

      <section aria-labelledby="more-title" className="mt-10">
        <h2 id="more-title" className={h2}>Other {exam.name} domains</h2>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {others.map(o => <li key={o.path}>
            <a href={o.path} data-testid="domain-other" className={`${linkStyle} h-full border hover:bg-accent`}>
              <span className="font-mono text-muted-foreground">{o.domain}.0</span>{o.content.name}
            </a>
          </li>)}
        </ul>
        <p className="mt-6 text-sm text-muted-foreground">Reviewed {reviewedOn(DOMAIN_PAGES_REVIEWED_ON)}.</p>
      </section>
    </main>
  </StaticContentShell>
}
