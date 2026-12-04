import { Link } from 'react-router'
import { motion } from 'motion/react'
import { getModule, getPath, lessons, paths } from '@/content'
import { overall, resumeLesson, statusOf, useProgress } from '@/store/progress'
import { SummitRings } from './SummitRings'

function splitTitle(title: string): [string, string] {
  const words = title.split(' ')
  if (words.length < 2) return ['', title]
  return [words.slice(0, -1).join(' ') + ' ', words[words.length - 1]!]
}

export function Hero() {
  const progress = useProgress()
  const lesson = resumeLesson(progress)
  const path = getPath(lesson.pathSlug)!
  const mod = getModule(lesson.pathSlug, lesson.moduleSlug)!
  const total = overall(progress)
  const fresh = total.started === 0
  const inModule = mod.lessons.findIndex((l) => l.id === lesson.id) + 1
  const [lead, tail] = splitTitle(lesson.title)
  const pct = total.ratio * 100
  const status = statusOf(progress, lesson.id)

  return (
    <section aria-labelledby="hero-title" className="grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
      <div className="lg:col-span-7">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="label mb-6 flex items-center gap-3"
        >
          <span className="inline-block h-px w-8 bg-signal" />
          {fresh ? 'Begin the route' : status === 'learning' ? 'Continue where you left off' : 'Next on the route'}
        </motion.p>

        <motion.h1
          id="hero-title"
          className="display text-[clamp(2.5rem,5.4vw,4.9rem)]"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
        >
          {lead}
          <em>{tail}</em>
        </motion.h1>

        <motion.div
          className="mt-8 max-w-[34rem]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25, duration: 0.6 }}
        >
          <p className="serif text-[18px] leading-snug text-ink-2">
            Path {String(path.number).padStart(2, '0')} · {path.title}
            <br />
            Module {path.number}.{mod.index} · {mod.title}
            <span className="text-ink-3"> — lesson {inModule} of {mod.lessons.length}</span>
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              to={`/lesson/${lesson.id}`}
              className="group inline-flex h-12 items-center gap-3 bg-signal px-6 text-[15px] font-semibold text-signal-ink no-underline transition-[filter,transform] hover:brightness-110 active:translate-y-px"
            >
              {fresh ? 'Start lesson 1' : 'Resume lesson'}
              <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
            <span className="label">
              Lesson {lesson.order} of {lessons.length}
            </span>
          </div>
        </motion.div>
      </div>

      <div className="relative mx-auto aspect-square w-full max-w-[460px] lg:col-span-5 lg:max-w-none">
        <SummitRings activeSlug={path.slug} />
        <div className="pointer-events-none absolute inset-0 grid place-items-center">
          <div className="bg-bg/85 px-3 py-2 text-center backdrop-blur-[2px]">
            <div className="serif tnum text-[54px] leading-none" style={{ fontVariationSettings: "'opsz' 144, 'wght' 340" }}>
              {pct.toFixed(pct > 0 && pct < 10 ? 1 : 0)}
              <span className="text-[24px] text-ink-3">%</span>
            </div>
            <div className="label mt-2">of the route walked</div>
          </div>
        </div>
        <span className="label absolute bottom-0 right-0 hidden text-right sm:block">
          {paths.length} rings · one per path
        </span>
      </div>
    </section>
  )
}
