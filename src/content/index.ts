import type { LearningPath, Lesson, Module } from './schema'
import { python, math, data, ml, dl } from './syllabus/foundations'
import { genai, vectors, rag, agents } from './syllabus/llm'
import { apps, mlops, advanced } from './syllabus/engineering'

export { projects } from './projects'
export * from './schema'

export const paths: LearningPath[] = [python, math, data, ml, dl, genai, vectors, rag, agents, apps, mlops, advanced]

/** Curriculum-ordered flat list of every lesson. Assigns the global `order`. */
export const lessons: Lesson[] = paths.flatMap((p) => p.modules.flatMap((m) => m.lessons))
lessons.forEach((l, i) => {
  l.order = i + 1
})

const lessonById = new Map(lessons.map((l) => [l.id, l]))
const pathBySlug = new Map(paths.map((p) => [p.slug, p]))

if (import.meta.env.DEV && lessonById.size !== lessons.length) {
  throw new Error('Duplicate lesson id in syllabus')
}

export const getLesson = (id: string) => lessonById.get(id)
export const getPath = (slug: string) => pathBySlug.get(slug)
export const getModule = (pathSlug: string, moduleSlug: string): Module | undefined =>
  pathBySlug.get(pathSlug)?.modules.find((m) => m.slug === moduleSlug)

export const nextLesson = (id: string) => {
  const l = lessonById.get(id)
  return l ? lessons[l.order] : undefined
}
export const prevLesson = (id: string) => {
  const l = lessonById.get(id)
  return l ? lessons[l.order - 2] : undefined
}
