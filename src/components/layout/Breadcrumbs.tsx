import { Link } from 'react-router'

export interface Crumb {
  label: string
  to?: string
}

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="label mb-8 flex flex-wrap items-center gap-x-2 gap-y-1">
      {items.map((c, i) => (
        <span key={c.label} className="flex items-center gap-2">
          {i > 0 && <span aria-hidden>/</span>}
          {c.to ? (
            <Link to={c.to} className="text-ink-2 no-underline hover:text-signal">
              {c.label}
            </Link>
          ) : (
            <span aria-current="page" className="text-ink">
              {c.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  )
}
