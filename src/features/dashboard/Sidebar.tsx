import { Link } from 'react-router'
import { getModule, getPath, projects, paths } from '@/content'
import { moduleTally, resumeLesson, revisionQueue, statusOf, upcoming, useProgress } from '@/store/progress'
import { StatusMark } from '@/components/ui/StatusMark'
import { Hairbar } from '@/components/ui/Hairbar'

const trail = (pathSlug: string, moduleSlug: string) => {
  const p = getPath(pathSlug)!
  const m = getModule(pathSlug, moduleSlug)!
  return `${p.number}.${m.index} ${m.title}`
}

function Block({ title, aside, children }: { title: string; aside?: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line-strong pt-4">
      <div className="mb-3 flex items-baseline justify-between">
        <h2 className="serif text-[22px] leading-none">{title}</h2>
        {aside && <span className="label">{aside}</span>}
      </div>
      {children}
    </section>
  )
}

export function UpNext() {
  const p = useProgress()
  const cur = resumeLesson(p)
  const items = upcoming(p, cur.id, 5).filter((l) => l.id !== cur.id).slice(0, 4)
  return (
    <Block title="Up next" aside="after this lesson">
      <ol className="m-0 list-none p-0">
        {items.map((l) => (
          <li key={l.id}>
            <Link to={`/lesson/${l.id}`} className="group flex items-start gap-3 border-b border-line py-2.5 text-ink no-underline">
              <span className="label mt-1 w-6 shrink-0 tnum">{String(l.order).padStart(2, '0')}</span>
              <span className="min-w-0">
                <span className="block text-[14px] leading-snug group-hover:text-signal">{l.title}</span>
                <span className="label mt-1.5 block truncate !normal-case !tracking-normal">{trail(l.pathSlug, l.moduleSlug)}</span>
              </span>
            </Link>
          </li>
        ))}
        {items.length === 0 && <li className="py-3 text-[14px] text-ink-2">You have reached the end of the curriculum.</li>}
      </ol>
    </Block>
  )
}

export function RevisionQueue() {
  const p = useProgress()
  const q = revisionQueue(p)
  return (
    <Block title="Revision queue" aside={q.length ? `${q.length} waiting` : undefined}>
      {q.length === 0 ? (
        <p className="m-0 text-[14px] leading-relaxed text-ink-2">
          Nothing needs revision. Set a lesson’s status to <span className="text-rose">Needs revision</span> and it will wait here, oldest first.
        </p>
      ) : (
        <ul className="m-0 list-none p-0">
          {q.slice(0, 5).map((l) => (
            <li key={l.id}>
              <Link to={`/lesson/${l.id}`} className="group flex items-center gap-3 border-b border-line py-2.5 text-ink no-underline">
                <StatusMark status={statusOf(p, l.id)} />
                <span className="min-w-0">
                  <span className="block truncate text-[14px] group-hover:text-signal">{l.title}</span>
                  <span className="label mt-1 block truncate !normal-case !tracking-normal">{trail(l.pathSlug, l.moduleSlug)}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Block>
  )
}

export function CurrentProject() {
  const p = useProgress()
  // The recommended project is the first whose unlocking module is not yet fully completed.
  const proj =
    projects.find((x) => moduleTally(p, x.pathSlug, x.unlockAfterModule).ratio < 1) ?? projects[projects.length - 1]!
  const path = paths.find((x) => x.slug === proj.pathSlug)!
  const unlock = path.modules.find((m) => m.slug === proj.unlockAfterModule)!
  const t = moduleTally(p, path.slug, unlock.slug)
  const ready = t.ratio === 1
  return (
    <Block title="Current project" aside={`Project ${proj.number} of ${projects.length}`}>
      <div className="serif text-[20px] leading-snug">{proj.title}</div>
      <p className="mb-4 mt-2 text-[14px] leading-relaxed text-ink-2">{proj.useCase}</p>
      <div className="mb-2 flex items-baseline justify-between">
        <span className="label">{ready ? 'Ready to build' : `Unlocks after ${path.number}.${unlock.index} ${unlock.title}`}</span>
        <span className="font-mono tnum text-[11px] text-ink-3">
          {t.completed}/{t.total}
        </span>
      </div>
      <Hairbar ratio={t.ratio} started={t.started / t.total} />
      <div className="label mt-4 flex flex-wrap gap-x-3 gap-y-1">
        {proj.stack.map((s) => (
          <span key={s}>{s}</span>
        ))}
      </div>
      <p className="label mt-4 !normal-case !tracking-normal text-ink-3">The Projects Lab opens in Phase 7.</p>
    </Block>
  )
}
