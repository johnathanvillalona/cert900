import type { Video } from "@/data/types"

/**
 * Label for a stand-in video: one made for another exam version, linked while
 * the lesson for this exam is not published yet (SY0-801 topics that link an
 * SY0-701 video). Null for regular videos.
 */
export function standInLabel(video: Pick<Video, "s">): string | null {
  return video.s ? `${video.s} video` : null
}

/** One sentence for pages that list an exam's videos, when any is a stand-in. */
export function standInNote(videos: Record<string, Pick<Video, "s">>, examCode: string): string | null {
  const codes = [...new Set(Object.values(videos).map((v) => v.s).filter((s): s is string => Boolean(s)))]
  if (codes.length === 0) return null
  return `Topics without a published ${examCode} lesson link the matching ${codes.join(" or ")} video, marked as such, until the ${examCode} lesson is released.`
}
