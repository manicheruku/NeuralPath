import { lessons } from '@/content'
import { overall, revisionQueue, statusOf, useProgress } from '@/store/progress'
import { paths } from '@/content'
import { pathTally } from '@/store/progress'

export function Stats() {
  const p = useProgress()
  const t = overall(p)
  const learning = lessons.filter((l) => ['learning', 'practiced'].includes(statusOf(p, l.id))).length
  const rev = revisionQueue(p).length
  const pathsTouched = paths.filter((x) => pathTally(p, x.slug).started > 0).length
  const items = [
    { k: 'Completed', v: t.completed, of: t.total },
    { k: 'In progress', v: learning },
    { k: 'Needs revision', v: rev },
    { k: 'Paths begun', v: pathsTouched, of: paths.length },
  ]
  return (
    <dl className="m-0 grid grid-cols-2 border-y border-line sm:grid-cols-4">
      {items.map((it, i) => (
        <div key={it.k} className={`px-0 py-5 sm:px-6 ${i > 0 ? 'sm:border-l sm:border-line' : 'sm:pl-0'} ${i % 2 === 1 ? 'border-l border-line pl-5 sm:pl-6' : ''}`}>
          <dt className="label">{it.k}</dt>
          <dd className="m-0 mt-3 flex items-baseline gap-2">
            <span className="serif tnum text-[38px] leading-none" style={{ fontVariationSettings: "'opsz' 96, 'wght' 360" }}>
              {it.v}
            </span>
            {it.of !== undefined && <span className="font-mono tnum text-[12px] text-ink-3">/ {it.of}</span>}
          </dd>
        </div>
      ))}
    </dl>
  )
}
