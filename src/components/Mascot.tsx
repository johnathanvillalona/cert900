import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"
import { consumeMascotHop, requestMascotHop } from "@/lib/mascot-hop"

/**
 * The cert900 mascot: a small robot that sits beside the wordmark inside the
 * header's brand link. Purely decorative (aria-hidden, not focusable), so the
 * header keeps the same controls and the brand link keeps its own label.
 *
 * Clicking the brand link makes it hop. A listener on the closest
 * `.brand-link` bumps a key, which remounts the SVG and restarts the one-shot
 * CSS animation. On pages where the brand link navigates home, the click also
 * sets a session flag so the homepage mascot (`hopOnArrival`) hops when it
 * mounts. Motion lives in index.css (.mascot-*) and stops under
 * prefers-reduced-motion.
 */
export function Mascot({ hopOnArrival = false, className }: { hopOnArrival?: boolean; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [hop, setHop] = useState(0)

  useEffect(() => {
    if (hopOnArrival && consumeMascotHop()) setHop(h => h + 1)
    const link = ref.current?.closest(".brand-link")
    if (!link) return
    const onClick = () => {
      if (!hopOnArrival) requestMascotHop()
      // Defer the remount by a frame. Remounting during dispatch detaches the
      // clicked node when the click lands on the mascot itself, and React then
      // skips the brand link's own onClick (navigation, scroll to top).
      requestAnimationFrame(() => setHop(h => h + 1))
    }
    link.addEventListener("click", onClick)
    return () => link.removeEventListener("click", onClick)
  }, [hopOnArrival])

  return (
    <span ref={ref} aria-hidden="true" data-testid="mascot" className={cn("mascot", className)}>
      <svg key={hop} viewBox="0 0 40 44" className={cn("mascot-svg", hop > 0 && "mascot-hop")} data-hop={hop}>
        <ellipse className="mascot-shadow" cx="20" cy="41.6" rx="10" ry="1.8" fill="#151b29" opacity="0.14" />
        <g className="mascot-body">
          <line x1="20" y1="9.5" x2="20" y2="4.5" stroke="#151b29" strokeWidth="2" strokeLinecap="round" />
          <circle className="mascot-tip" cx="20" cy="3.6" r="2.6" fill="#f2b27c" stroke="#151b29" strokeWidth="1.5" />
          <rect x="11" y="34.5" width="6" height="4.5" rx="2.2" fill="#151b29" />
          <rect x="23" y="34.5" width="6" height="4.5" rx="2.2" fill="#151b29" />
          <rect x="5" y="9" width="30" height="27" rx="10" fill="#f2b27c" stroke="#151b29" strokeWidth="2" />
          <rect x="10" y="14" width="20" height="13" rx="4.5" fill="#151b29" />
          <g className="mascot-eyes" fill="#f8fafc">
            <rect x="14" y="17.5" width="3.2" height="5" rx="1.6" />
            <rect x="22.8" y="17.5" width="3.2" height="5" rx="1.6" />
          </g>
          <g className="mascot-happy" fill="none" stroke="#f8fafc" strokeWidth="1.7" strokeLinecap="round">
            <path d="M13.8 21.6q1.8-2.8 3.6 0" />
            <path d="M22.6 21.6q1.8-2.8 3.6 0" />
          </g>
          <circle cx="10.6" cy="30.6" r="1.7" fill="#e0855a" opacity="0.55" />
          <circle cx="29.4" cy="30.6" r="1.7" fill="#e0855a" opacity="0.55" />
          <path d="M17 30.6q3 2.3 6 0" fill="none" stroke="#151b29" strokeWidth="1.6" strokeLinecap="round" />
        </g>
      </svg>
    </span>
  )
}
