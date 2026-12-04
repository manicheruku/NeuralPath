import { useRef, useState } from 'react'
import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { updateSettings, useSettings, type MotionPref, type Theme } from '@/store/settings'
import { exportProgress, importProgress, resetProgress } from '@/store/progress'

function Choice<T extends string>({ value, options, onChange, label }: { value: T; options: { v: T; l: string }[]; onChange: (v: T) => void; label: string }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={o.v}
          aria-pressed={value === o.v}
          onClick={() => onChange(o.v)}
          className={`h-10 border px-4 text-[14px] transition-colors ${value === o.v ? 'border-ink bg-ink text-bg' : 'border-line text-ink-2 hover:border-line-strong hover:text-ink'}`}
        >
          {o.l}
        </button>
      ))}
    </div>
  )
}

function Row({ title, hint, children }: { title: string; hint: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-line py-7 md:grid-cols-[1fr_1.4fr]">
      <div>
        <h2 className="serif text-[22px] leading-none">{title}</h2>
        <p className="mt-2 max-w-xs text-[14px] text-ink-2">{hint}</p>
      </div>
      <div>{children}</div>
    </section>
  )
}

export function SettingsPage() {
  const s = useSettings()
  const fileRef = useRef<HTMLInputElement>(null)
  const [msg, setMsg] = useState('')
  const [confirmReset, setConfirmReset] = useState(false)

  const download = () => {
    const url = URL.createObjectURL(new Blob([exportProgress()], { type: 'application/json' }))
    const a = Object.assign(document.createElement('a'), { href: url, download: 'neuralpath-progress.json' })
    a.click()
    URL.revokeObjectURL(url)
    setMsg('Progress exported.')
  }

  return (
    <div className="mx-auto max-w-[900px]">
      <Breadcrumbs items={[{ label: 'Dashboard', to: '/' }, { label: 'Settings' }]} />
      <h1 className="display mb-10 text-[clamp(2.4rem,5vw,4rem)]">
        Make it <em>yours</em>
      </h1>

      <Row title="Theme" hint="Dark ink is the default; light is warm paper.">
        <Choice<Theme> label="Theme" value={s.theme} onChange={(theme) => updateSettings({ theme })} options={[{ v: 'dark', l: 'Dark' }, { v: 'light', l: 'Light' }]} />
      </Row>
      <Row title="Motion" hint="Follow your system setting, or override it. Reduced motion removes all animation.">
        <Choice<MotionPref>
          label="Motion"
          value={s.motion}
          onChange={(motion) => updateSettings({ motion })}
          options={[{ v: 'system', l: 'Match system' }, { v: 'reduce', l: 'Reduce' }, { v: 'full', l: 'Full' }]}
        />
      </Row>
      <Row title="Your data" hint="Progress lives only in this browser. Export a backup before clearing site data or switching device.">
        <div className="flex flex-wrap gap-2">
          <button onClick={download} className="h-10 border border-line px-4 text-[14px] text-ink-2 hover:border-line-strong hover:text-ink">
            Export progress
          </button>
          <button onClick={() => fileRef.current?.click()} className="h-10 border border-line px-4 text-[14px] text-ink-2 hover:border-line-strong hover:text-ink">
            Import progress
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            hidden
            onChange={async (e) => {
              const f = e.target.files?.[0]
              if (!f) return
              setMsg(importProgress(await f.text()) ? 'Progress imported.' : 'That file is not a NeuralPath progress export.')
              e.target.value = ''
            }}
          />
          {confirmReset ? (
            <span className="flex items-center gap-2">
              <button
                onClick={() => (resetProgress(), setConfirmReset(false), setMsg('Progress cleared.'))}
                className="h-10 bg-rose px-4 text-[14px] font-semibold text-bg"
              >
                Yes, erase everything
              </button>
              <button onClick={() => setConfirmReset(false)} className="h-10 px-3 text-[14px] text-ink-2 hover:text-ink">
                Cancel
              </button>
            </span>
          ) : (
            <button onClick={() => setConfirmReset(true)} className="h-10 border border-line px-4 text-[14px] text-rose hover:border-rose">
              Reset progress
            </button>
          )}
        </div>
        <p role="status" className="label mt-4 !normal-case !tracking-normal text-ink-2">
          {msg}
        </p>
      </Row>
    </div>
  )
}
