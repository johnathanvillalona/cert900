import type { GuidePbq } from "../data/guide-samples"

/** Display order and labels for the PBQ formats, shared by the PBQ guide and the domain pages. */
export const PBQ_KIND_LABELS: [GuidePbq["kind"], string][] = [
  ["terminal", "Simulated terminal"],
  ["config", "Configuration panels"],
  ["hotspot", "Network diagram hotspots"],
  ["dragconnect", "Drag-to-connect cabling"],
  ["match", "Matching"],
  ["order", "Ordering"],
]
