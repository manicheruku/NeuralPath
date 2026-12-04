import { motion } from 'motion/react'
import { paths } from '@/content'
import { pathTally, useProgress } from '@/store/progress'

const N = paths.length
const CX = 200
const CY = 200

/** A hand-built contour map: ring i is learning path i; its drawn arc is how much of it you've completed. */
function ringPath(i: number): string {
  const R = 168 - i * 12.6
  const pts: string[] = []
  const steps = 160
  for (let s = 0; s <= steps; s++) {
    const t = (s / steps) * Math.PI * 2 - Math.PI / 2
    const wobble = 1 + 0.055 * Math.sin(2 * t + 0.8) + 0.04 * Math.sin(3 * t + 2.1 + i * 0.12) + 0.022 * Math.sin(5 * t + i * 0.45)
    const r = R * wobble
    pts.push(`${s === 0 ? 'M' : 'L'}${(CX + r * Math.cos(t)).toFixed(2)} ${(CY + r * Math.sin(t)).toFixed(2)}`)
  }
  return pts.join(' ') + 'Z'
}

const RINGS = paths.map((_, i) => ringPath(i))

export function SummitRings({ activeSlug }: { activeSlug: string }) {
  const progress = useProgress()
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" role="img" aria-label="Contour map: each ring is a learning path, filled by how much of it you have completed.">
      {paths.map((p, i) => {
        const t = pathTally(progress, p.slug)
        const active = p.slug === activeSlug
        return (
          <g key={p.slug}>
            <motion.path
              d={RINGS[i]}
              fill="none"
              stroke={active ? 'var(--ink-3)' : 'var(--line-strong)'}
              strokeWidth={active ? 1.4 : 1}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.4, delay: (N - i) * 0.05, ease: [0.3, 0.6, 0.2, 1] }}
            />
            {t.ratio > 0 && (
              <path d={RINGS[i]} pathLength={1} fill="none" stroke="var(--moss)" strokeWidth={2.4} strokeLinecap="round" strokeDasharray={`${t.ratio} 1`} />
            )}
          </g>
        )
      })}
      <circle cx={CX} cy={CY} r="3.5" fill="var(--signal)" />
    </svg>
  )
}
