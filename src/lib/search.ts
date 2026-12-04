import { lessons, paths, getPath } from '@/content'

export interface SearchHit {
  lessonId: string
  title: string
  trail: string
  score: number
}

const norm = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}\s]/gu, ' ')

const index = lessons.map((l) => {
  const p = getPath(l.pathSlug)!
  const m = p.modules.find((x) => x.slug === l.moduleSlug)!
  return {
    l,
    title: norm(l.title),
    context: norm(`${m.title} ${p.title}`),
    trail: `${String(p.number).padStart(2, '0')} ${p.title} › ${m.title}`,
  }
})

/** Every query term must match; title hits outrank module/path hits, prefix hits outrank substrings. */
export function search(query: string, limit = 12): SearchHit[] {
  const terms = norm(query).split(/\s+/).filter(Boolean)
  if (!terms.length) return []
  const hits: SearchHit[] = []
  for (const e of index) {
    let score = 0
    let ok = true
    for (const t of terms) {
      if (e.title.startsWith(t)) score += 6
      else if (e.title.includes(' ' + t)) score += 4
      else if (e.title.includes(t)) score += 3
      else if (e.context.includes(t)) score += 1
      else {
        ok = false
        break
      }
    }
    if (ok) hits.push({ lessonId: e.l.id, title: e.l.title, trail: e.trail, score })
  }
  return hits.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title)).slice(0, limit)
}

export const pathCount = paths.length
