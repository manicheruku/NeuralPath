import type { Status } from '@/store/progress'
import { STATUS_LABEL } from '@/store/progress'

const colour: Record<Status, string> = {
  'not-started': 'var(--ink-3)',
  learning: 'var(--signal)',
  practiced: 'var(--ochre)',
  completed: 'var(--moss)',
  'needs-revision': 'var(--rose)',
}

/** A small glyph whose *shape* (not only colour) encodes status. */
export function StatusMark({ status, size = 14, title = true }: { status: Status; size?: number; title?: boolean }) {
  const c = colour[status]
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" role="img" aria-label={STATUS_LABEL[status]} className="shrink-0">
      {title && <title>{STATUS_LABEL[status]}</title>}
      {status === 'not-started' && <circle cx="7" cy="7" r="5" fill="none" stroke={c} strokeWidth="1.2" />}
      {status === 'learning' && (
        <>
          <circle cx="7" cy="7" r="5" fill="none" stroke={c} strokeWidth="1.2" />
          <path d="M7 2 A5 5 0 0 1 7 12 Z" fill={c} />
        </>
      )}
      {status === 'practiced' && (
        <>
          <circle cx="7" cy="7" r="5" fill="none" stroke={c} strokeWidth="1.2" />
          <circle cx="7" cy="7" r="2.2" fill={c} />
        </>
      )}
      {status === 'completed' && (
        <>
          <circle cx="7" cy="7" r="5.6" fill={c} />
          <path d="M4.4 7.2 6.3 9 9.7 5.2" fill="none" stroke="var(--bg)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {status === 'needs-revision' && (
        <>
          <circle cx="7" cy="7" r="5" fill="none" stroke={c} strokeWidth="1.2" strokeDasharray="2 1.6" />
          <path d="M7 4.2v3.2M7 9.3v.1" stroke={c} strokeWidth="1.5" strokeLinecap="round" />
        </>
      )}
    </svg>
  )
}
