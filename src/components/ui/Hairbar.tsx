/** Thin progress rule. `ratio` 0..1. Shows a started marker so 0% is still legible. */
export function Hairbar({ ratio, started = 0, className = '' }: { ratio: number; started?: number; className?: string }) {
  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(ratio * 100)}
      className={`relative h-[3px] w-full bg-line ${className}`}
    >
      <div className="absolute inset-y-0 left-0 bg-ink-3/50" style={{ width: `${Math.max(ratio, started) * 100}%` }} />
      <div className="absolute inset-y-0 left-0 bg-moss transition-[width] duration-700" style={{ width: `${ratio * 100}%` }} />
    </div>
  )
}
