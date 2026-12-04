import { useSyncExternalStore } from 'react'
import { createPersistedStore } from '@/lib/persist'

export type Theme = 'dark' | 'light'
export type MotionPref = 'system' | 'reduce' | 'full'

interface Settings {
  theme: Theme
  motion: MotionPref
}

const systemTheme = (): Theme => {
  try {
    return matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
  } catch {
    return 'dark'
  }
}

const store = createPersistedStore<Settings>('neuralpath:settings:v1', { theme: systemTheme(), motion: 'system' }, (raw) => {
  const r = (raw ?? {}) as Partial<Settings>
  return {
    theme: r.theme === 'light' || r.theme === 'dark' ? r.theme : systemTheme(),
    motion: r.motion === 'reduce' || r.motion === 'full' ? r.motion : 'system',
  }
})

export const useSettings = () => useSyncExternalStore(store.subscribe, store.get)

export function updateSettings(patch: Partial<Settings>) {
  store.set((s) => ({ ...s, ...patch }))
  applySettings()
}

export function applySettings() {
  const s = store.get()
  document.documentElement.dataset.theme = s.theme
  document.documentElement.dataset.motion = s.motion
}
