import type { LearningPath, Level, Lesson, Module } from '../schema'

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

export type ModuleDraft = [title: string, lessons: string[]]

export interface PathDraft {
  slug: string
  title: string
  summary: string
  level: Level
  prerequisites: string[]
  objectives: string[]
  modules: ModuleDraft[]
}

/** Expands a compact draft into fully-addressed paths. `order` is assigned later in index.ts. */
export function definePath(number: number, d: PathDraft): LearningPath {
  const modules: Module[] = d.modules.map(([title, lessons], mi) => {
    const moduleSlug = slugify(title)
    const ls: Lesson[] = lessons.map((lt) => {
      const slug = slugify(lt)
      return {
        id: `${d.slug}.${moduleSlug}.${slug}`,
        slug,
        title: lt,
        pathSlug: d.slug,
        moduleSlug,
        order: 0,
      }
    })
    return { slug: moduleSlug, title, index: mi + 1, lessons: ls }
  })
  return {
    slug: d.slug,
    number,
    title: d.title,
    summary: d.summary,
    level: d.level,
    prerequisites: d.prerequisites,
    objectives: d.objectives,
    modules,
    lessonCount: modules.reduce((n, m) => n + m.lessons.length, 0),
  }
}
