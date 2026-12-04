import { useSyncExternalStore } from 'react'
import { createPersistedStore } from '@/lib/persist'
import { getLesson, lessons, paths } from '@/content'

export type Status = 'not-started' | 'learning' | 'practiced' | 'completed' | 'needs-revision'

export const STATUS_ORDER: Status[] = ['not-started', 'learning', 'practiced', 'completed', 'needs-revision']

export const STATUS_LABEL: Record<Status, string> = {
  'not-started': 'Not started',
  learning: 'Learning',
  practiced: 'Practiced',
  completed: 'Completed',
  'needs-revision': 'Needs revision',
}

interface LessonRecord {
  status: Status
  updatedAt: number
}

interface ProgressState {
  version: 1
  lessons: Record<string, LessonRecord>
  lastVisited?: { id: string; at: number }
}

const empty: ProgressState = { version: 1, lessons: {} }

const store = createPersistedStore<ProgressState>('neuralpath:progress:v1', empty, (raw) => {
  const r = raw as Partial<ProgressState> | null
  if (!r || r.version !== 1 || typeof r.lessons !== 'object' || !r.lessons) return empty
  // Drop records for lessons that no longer exist in the syllabus.
  const kept: Record<string, LessonRecord> = {}
  for (const [id, rec] of Object.entries(r.lessons)) {
    if (getLesson(id) && rec && STATUS_ORDER.includes(rec.status)) kept[id] = rec
  }
  return { version: 1, lessons: kept, lastVisited: r.lastVisited && getLesson(r.lastVisited.id) ? r.lastVisited : undefined }
})

export const useProgress = () => useSyncExternalStore(store.subscribe, store.get)

export function setStatus(id: string, status: Status) {
  store.set((s) => {
    const lessonsNext = { ...s.lessons }
    if (status === 'not-started') delete lessonsNext[id]
    else lessonsNext[id] = { status, updatedAt: Date.now() }
    return { ...s, lessons: lessonsNext }
  })
}

/** Records a visit; a never-touched lesson moves to "learning". */
export function visitLesson(id: string) {
  store.set((s) => ({
    ...s,
    lastVisited: { id, at: Date.now() },
    lessons: s.lessons[id] ? s.lessons : { ...s.lessons, [id]: { status: 'learning', updatedAt: Date.now() } },
  }))
}

export const resetProgress = () => store.reset()
export const exportProgress = () => JSON.stringify(store.get(), null, 2)

export function importProgress(json: string): boolean {
  try {
    const parsed = JSON.parse(json) as ProgressState
    if (parsed.version !== 1 || typeof parsed.lessons !== 'object') return false
    store.set(() => parsed)
    return true
  } catch {
    return false
  }
}

/* ---- Derived selectors (pure; take a state snapshot) ---------------------- */

export const statusOf = (s: ProgressState, id: string): Status => s.lessons[id]?.status ?? 'not-started'

export interface Tally {
  total: number
  completed: number
  started: number
  /** 0..1, completed lessons only. */
  ratio: number
}

const tally = (s: ProgressState, ids: string[]): Tally => {
  let completed = 0
  let started = 0
  for (const id of ids) {
    const st = statusOf(s, id)
    if (st === 'completed') completed++
    if (st !== 'not-started') started++
  }
  return { total: ids.length, completed, started, ratio: ids.length ? completed / ids.length : 0 }
}

export const overall = (s: ProgressState) => tally(s, lessons.map((l) => l.id))

export const pathTally = (s: ProgressState, slug: string) =>
  tally(s, paths.find((p) => p.slug === slug)?.modules.flatMap((m) => m.lessons.map((l) => l.id)) ?? [])

export const moduleTally = (s: ProgressState, pathSlug: string, moduleSlug: string) =>
  tally(s, paths.find((p) => p.slug === pathSlug)?.modules.find((m) => m.slug === moduleSlug)?.lessons.map((l) => l.id) ?? [])

export const revisionQueue = (s: ProgressState) =>
  Object.entries(s.lessons)
    .filter(([, r]) => r.status === 'needs-revision')
    .sort((a, b) => a[1].updatedAt - b[1].updatedAt)
    .map(([id]) => getLesson(id)!)

/** The lesson to resume: last visited if unfinished, else the first not-completed lesson in curriculum order. */
export function resumeLesson(s: ProgressState) {
  const last = s.lastVisited && getLesson(s.lastVisited.id)
  if (last && statusOf(s, last.id) !== 'completed') return last
  if (last) {
    const after = lessons.slice(last.order).find((l) => statusOf(s, l.id) !== 'completed')
    if (after) return after
  }
  return lessons.find((l) => statusOf(s, l.id) !== 'completed') ?? lessons[0]!
}

export const upcoming = (s: ProgressState, fromId: string, n: number) => {
  const from = getLesson(fromId)
  return lessons.slice(from ? from.order : 0).filter((l) => statusOf(s, l.id) !== 'completed').slice(0, n)
}

export const pathSlugActive = (s: ProgressState) => resumeLesson(s).pathSlug
