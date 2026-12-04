import { Link } from 'react-router'

export function NotFound({ what = 'page' }: { what?: string }) {
  return (
    <div className="mx-auto max-w-[640px] pt-16">
      <p className="label mb-4">Off the route</p>
      <h1 className="display text-[clamp(2.4rem,6vw,4.4rem)]">
        That {what} <em>doesn’t exist</em>
      </h1>
      <p className="mt-6 text-ink-2">The link may be old, or the syllabus may have changed. Head back and pick up where you were.</p>
      <Link to="/" className="mt-8 inline-flex h-11 items-center bg-signal px-5 font-semibold text-signal-ink no-underline">
        Back to the dashboard
      </Link>
    </div>
  )
}
