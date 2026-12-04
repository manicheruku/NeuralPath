import { NavLink } from 'react-router'
import { paths } from '@/content'
import { pathTally, pathSlugActive, useProgress } from '@/store/progress'

interface NavItem {
  to?: string
  label: string
  n: string
  soon?: string
}

export const NAV: NavItem[] = [
  { to: '/', label: 'Dashboard', n: '00' },
  { label: 'Roadmap', n: '01', soon: 'Phase 2' },
  { label: 'Projects', n: '02', soon: 'Phase 7' },
  { label: 'Progress', n: '03', soon: 'Phase 5' },
  { label: 'Revision', n: '04', soon: 'Phase 6' },
  { to: '/settings', label: 'Settings', n: '05' },
]

export function Wordmark() {
  return (
    <NavLink to="/" className="flex items-center gap-2.5 group" aria-label="NeuralPath home">
      <svg width="26" height="26" viewBox="0 0 32 32" aria-hidden>
        <path d="M5 26 C10 26 10 7 16 7 S22 26 27 26" fill="none" stroke="var(--signal)" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="16" cy="7" r="2.6" fill="var(--ink)" />
      </svg>
      <span className="serif text-[21px] leading-none" style={{ fontVariationSettings: "'opsz' 60, 'wght' 460" }}>
        Neural<em className="italic text-signal" style={{ fontWeight: 360 }}>Path</em>
      </span>
    </NavLink>
  )
}

export function NavList({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav aria-label="Primary">
      <ul className="m-0 list-none p-0">
        {NAV.map((it) => (
          <li key={it.label}>
            {it.to ? (
              <NavLink
                to={it.to}
                end={it.to === '/'}
                onClick={onNavigate}
                className={({ isActive }) =>
                  `group flex items-baseline gap-3 py-[7px] no-underline transition-colors ${isActive ? 'text-ink' : 'text-ink-2 hover:text-ink'}`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className={`label w-5 ${isActive ? '!text-signal' : ''}`}>{it.n}</span>
                    <span className="serif text-[19px] leading-tight">{it.label}</span>
                    {isActive && <span className="ml-auto h-px w-6 bg-signal" />}
                  </>
                )}
              </NavLink>
            ) : (
              <div className="flex items-baseline gap-3 py-[7px] text-ink-3" aria-disabled="true">
                <span className="label w-5">{it.n}</span>
                <span className="serif text-[19px] leading-tight">{it.label}</span>
                <span className="label ml-auto whitespace-nowrap !text-[9px] !leading-none border border-line px-1.5 py-[3px]">{it.soon}</span>
              </div>
            )}
          </li>
        ))}
      </ul>
    </nav>
  )
}

/** The route: 12 stations on a vertical line; filled to where you are. */
export function RouteSpine() {
  const progress = useProgress()
  const active = pathSlugActive(progress)
  const activeIdx = paths.findIndex((p) => p.slug === active)
  return (
    <div>
      <div className="label mb-3">The route</div>
      <ol className="relative m-0 list-none p-0">
        <span aria-hidden className="absolute left-[5px] top-2 bottom-2 w-px bg-line-strong" />
        <span
          aria-hidden
          className="absolute left-[5px] top-2 w-px bg-signal transition-[height] duration-700"
          style={{ height: `calc((100% - 1rem) * ${activeIdx / (paths.length - 1)})` }}
        />
        {paths.map((p, i) => {
          const t = pathTally(progress, p.slug)
          const done = t.ratio === 1
          const here = i === activeIdx
          return (
            <li key={p.slug} className="relative flex items-center gap-3 py-[3px]">
              <span
                className={`relative z-10 block h-[11px] w-[11px] shrink-0 rounded-full border ${
                  done ? 'border-moss bg-moss' : here ? 'border-signal bg-signal' : i < activeIdx ? 'border-signal bg-bg' : 'border-line-strong bg-bg'
                } ${here ? 'pulse-dot' : ''}`}
              />
              <span className={`truncate text-[12px] leading-tight ${here ? 'text-ink' : 'text-ink-3'}`} title={p.title}>
                <span className="font-mono tnum mr-1.5 text-[10px]">{String(p.number).padStart(2, '0')}</span>
                {p.title}
              </span>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
