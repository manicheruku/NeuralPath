/**
 * Content schema. Syllabus structure (this file's types) is separate from lesson
 * bodies (Phase 3/8), which attach to a Lesson by `id` and follow `LessonBody`.
 */

export type Level = 'Foundation' | 'Core' | 'Applied' | 'Advanced'

export interface Lesson {
  /** Globally unique, stable: `<path>.<module>.<lesson>` e.g. `python.basics.variables`. Used as progress key. */
  id: string
  slug: string
  title: string
  pathSlug: string
  moduleSlug: string
  /** 1-based position inside the whole curriculum. */
  order: number
}

export interface Module {
  slug: string
  title: string
  /** 1-based, within the path (rendered as `01.2`). */
  index: number
  lessons: Lesson[]
}

export interface LearningPath {
  slug: string
  /** 1..12 */
  number: number
  title: string
  /** One honest sentence about what the learner will be able to do. */
  summary: string
  level: Level
  prerequisites: string[]
  objectives: string[]
  modules: Module[]
  lessonCount: number
}

export interface Project {
  slug: string
  number: number
  title: string
  useCase: string
  /** Path the project belongs to; it unlocks after that path's `unlockAfterModule`. */
  pathSlug: string
  /** Module slug in `pathSlug` after which the project becomes the recommended next build. */
  unlockAfterModule: string
  stack: string[]
}

/* ---- Lesson body (authored in Phase 3/8) ---------------------------------- */

export const LESSON_SECTIONS = [
  'Learning objectives',
  'What is this concept?',
  'Why do we need it?',
  'Beginner-friendly explanation',
  'Analogy from real life',
  'How it works internally',
  'Step-by-step explanation',
  'Mathematical intuition',
  'Interactive visual explanation',
  'Python implementation',
  'The code, line by line',
  'Real-world AI applications',
  'Where it is used in AI engineering',
  'Real-world example',
  'Common mistakes and misconceptions',
  'Hands-on exercise',
  'Quiz',
  'Interview questions',
  'Revision notes',
  'Mark your progress',
] as const

export type SectionTitle = (typeof LESSON_SECTIONS)[number]

export interface VideoRef {
  title: string
  creator: string
  /** Official public embed URL, e.g. https://www.youtube-nocookie.com/embed/<id> */
  embedUrl: string
}

export interface QuizQuestion {
  prompt: string
  options: string[]
  answerIndex: number
  explanation: string
}

export interface LessonBody {
  lessonId: string
  description: string
  objectives: string[]
  prerequisites: string[]
  sections: Partial<Record<SectionTitle, string>> // Markdown
  code: { title: string; language: 'python'; source: string; tested: boolean }[]
  visualization?: { component: string; props?: Record<string, unknown> }
  videos: VideoRef[]
  exercises: { prompt: string; starter?: string; hints: string[] }[]
  quiz: QuizQuestion[]
  revisionNotes: string[]
  related: string[] // lesson ids
}
