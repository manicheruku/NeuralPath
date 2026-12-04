import { useEffect } from 'react'
import { Link, useParams } from 'react-router'
import { getLesson, getModule, getPath, LESSON_SECTIONS, nextLesson, prevLesson } from '@/content'
import { setStatus, statusOf, STATUS_LABEL, STATUS_ORDER, useProgress, visitLesson } from '@/store/progress'
import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { StatusMark } from '@/components/ui/StatusMark'
import { NotFound } from './NotFound'

export function LessonPage() {
  const { lessonId = '' } = useParams()
  const lesson = getLesson(lessonId)
  const progress = useProgress()

  useEffect(() => {
    if (lesson) visitLesson(lesson.id)
  }, [lesson])

  if (!lesson) return <NotFound what="lesson" />
  const path = getPath(lesson.pathSlug)!
  const mod = getModule(lesson.pathSlug, lesson.moduleSlug)!
  const status = statusOf(progress, lesson.id)
  const prev = prevLesson(lesson.id)
  const next = nextLesson(lesson.id)

  return (
    <article className="mx-auto max-w-[1100px]">
      <Breadcrumbs
        items={[
          { label: 'Dashboard', to: '/' },
          { label: `${String(path.number).padStart(2, '0')} ${path.title}` },
          { label: `${path.number}.${mod.index} ${mod.title}` },
        ]}
      />
      <p className="label mb-4">Lesson {lesson.order}</p>
      <h1 className="display max-w-[16ch] text-[clamp(2.4rem,5.5vw,4.6rem)]">{lesson.title}</h1>

      <fieldset className="mt-10 border-0 p-0">
        <legend className="label mb-3">Your progress on this lesson</legend>
        <div className="flex flex-wrap gap-2">
          {STATUS_ORDER.map((s) => (
            <button
              key={s}
              onClick={() => setStatus(lesson.id, s)}
              aria-pressed={status === s}
              className={`flex h-10 items-center gap-2 border px-3.5 text-[13px] transition-colors ${
                status === s ? 'border-ink bg-ink text-bg' : 'border-line text-ink-2 hover:border-line-strong hover:text-ink'
              }`}
            >
              <StatusMark status={s} size={13} title={false} />
              {STATUS_LABEL[s]}
            </button>
          ))}
        </div>
      </fieldset>

      <section className="mt-14 grid gap-10 border-t border-line-strong pt-8 md:grid-cols-[1fr_1.2fr]">
        <div>
          <h2 className="serif text-[26px] leading-tight">Lesson content is still to be written</h2>
          <p className="mt-3 max-w-md text-ink-2">
            This lesson’s teaching material is authored in Phase 8, after the lesson page, visualisations and quizzes exist. Nothing here is
            placeholder text: the list on the right is the fixed 20-part structure every lesson will follow. Your status choice above is saved
            and counts toward your progress already.
          </p>
        </div>
        <ol className="m-0 grid list-none grid-cols-1 gap-x-8 p-0 sm:grid-cols-2">
          {LESSON_SECTIONS.map((s, i) => (
            <li key={s} className="flex items-baseline gap-3 border-b border-line py-2 text-[14px] text-ink-2">
              <span className="label w-5 tnum">{String(i + 1).padStart(2, '0')}</span>
              {s}
            </li>
          ))}
        </ol>
      </section>

      <nav aria-label="Lesson navigation" className="mt-16 grid gap-px border-y border-line sm:grid-cols-2">
        {prev ? (
          <Link to={`/lesson/${prev.id}`} className="group block py-5 text-ink no-underline">
            <span className="label">← Previous</span>
            <span className="serif mt-2 block text-[20px] leading-tight group-hover:text-signal">{prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link to={`/lesson/${next.id}`} className="group block py-5 text-ink no-underline sm:border-l sm:border-line sm:pl-6 sm:text-right">
            <span className="label">Next →</span>
            <span className="serif mt-2 block text-[20px] leading-tight group-hover:text-signal">{next.title}</span>
          </Link>
        )}
      </nav>
    </article>
  )
}
