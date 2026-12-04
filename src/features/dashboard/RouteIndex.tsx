import { useState } from 'react'
import { Link } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { paths } from '@/content'
import { moduleTally, pathSlugActive, pathTally, useProgress } from '@/store/progress'
import { Hairbar } from '@/components/ui/Hairbar'

export function RouteIndex() {
  const progress = useProgress()
  const [open, setOpen] = useState<string | null>(() => pathSlugActive(progress))
  const active = pathSlugActive(progress)

  return (
    <section aria-labelledby="route-h">
      <div className="mb-5 flex items-end justify-between gap-4">
        <h2 id="route-h" className="serif text-[28px] leading-none">
          The route, in twelve parts
        </h2>
        <span className="label hidden sm:block">Select a path to unfold its modules</span>
      </div>
      <ol className="m-0 list-none border-t border-line-strong p-0">
        {paths.map((p) => {
          const t = pathTally(progress, p.slug)
          const isOpen = open === p.slug
          const isActive = active === p.slug
          const first = p.modules[0]!.lessons[0]!
          return (
            <li key={p.slug} className="border-b border-line">
              <button
                onClick={() => setOpen(isOpen ? null : p.slug)}
                aria-expanded={isOpen}
                aria-controls={`panel-${p.slug}`}
                className="group grid w-full grid-cols-[2.6rem_1fr_auto] items-center gap-x-3 py-4 text-left sm:grid-cols-[4rem_1fr_9rem_6rem] sm:gap-x-5"
              >
                <span
                  className={`serif tnum text-[34px] leading-none transition-colors sm:text-[44px] ${isActive ? 'text-signal' : 'text-ink-3 group-hover:text-ink-2'}`}
                  style={{ fontVariationSettings: "'opsz' 144, 'wght' 300" }}
                >
                  {String(p.number).padStart(2, '0')}
                </span>
                <span className="min-w-0">
                  <span className="serif block text-[21px] leading-tight transition-colors group-hover:text-signal sm:text-[24px]">{p.title}</span>
                  <span className="label mt-2 block">
                    {p.level} · {p.modules.length} modules · {p.lessonCount} lessons
                  </span>
                </span>
                <span className="hidden sm:block">
                  <Hairbar ratio={t.ratio} started={t.started / t.total} />
                  <span className="font-mono tnum mt-2 block text-[11px] text-ink-3">
                    {t.completed} / {t.total} done
                  </span>
                </span>
                <span className="label flex items-center justify-end gap-2 sm:justify-self-end" aria-hidden>
                  <span className="hidden sm:inline">{isOpen ? 'Fold' : 'Unfold'}</span>
                  <span className={`text-[14px] transition-transform ${isOpen ? 'rotate-45' : ''}`}>+</span>
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`panel-${p.slug}`}
                    role="region"
                    aria-label={`${p.title} details`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="grid gap-8 pb-8 pt-1 sm:grid-cols-[4rem_1fr] sm:gap-x-5 md:grid-cols-[4rem_1fr_1fr]">
                      <div className="hidden sm:block" />
                      <div>
                        <p className="serif max-w-md text-[18px] leading-snug text-ink-2">{p.summary}</p>
                        <div className="label mb-2 mt-6">Before you start</div>
                        <ul className="m-0 list-none space-y-1 p-0 text-[14px] text-ink-2">
                          {p.prerequisites.map((x) => (
                            <li key={x}>— {x}</li>
                          ))}
                        </ul>
                        <Link
                          to={`/lesson/${first.id}`}
                          className="mt-6 inline-flex items-center gap-2 border-b border-signal pb-0.5 text-[14px] font-semibold text-ink no-underline hover:text-signal"
                        >
                          {t.started ? 'Open first lesson' : 'Start this path'} <span aria-hidden>→</span>
                        </Link>
                      </div>
                      <div>
                        <div className="label mb-2">Modules</div>
                        <ol className="m-0 list-none p-0">
                          {p.modules.map((m) => {
                            const mt = moduleTally(progress, p.slug, m.slug)
                            return (
                              <li key={m.slug}>
                                <Link
                                  to={`/lesson/${m.lessons[0]!.id}`}
                                  className="group/m flex items-baseline gap-3 border-b border-line py-2 text-ink no-underline"
                                >
                                  <span className="label w-8">
                                    {p.number}.{m.index}
                                  </span>
                                  <span className="flex-1 text-[14px] group-hover/m:text-signal">{m.title}</span>
                                  <span className="font-mono tnum text-[11px] text-ink-3">
                                    {mt.completed}/{mt.total}
                                  </span>
                                </Link>
                              </li>
                            )
                          })}
                        </ol>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
