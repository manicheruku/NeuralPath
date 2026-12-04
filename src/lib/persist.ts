/** Tiny external store persisted to localStorage; safe when storage is unavailable. */
export function createPersistedStore<T>(key: string, initial: T, migrate?: (raw: unknown) => T) {
  let state: T = initial
  const listeners = new Set<() => void>()

  try {
    const raw = localStorage.getItem(key)
    if (raw) {
      const parsed: unknown = JSON.parse(raw)
      state = migrate ? migrate(parsed) : (parsed as T)
    }
  } catch {
    /* corrupt or unavailable storage: start fresh */
  }

  const persist = () => {
    try {
      localStorage.setItem(key, JSON.stringify(state))
    } catch {
      /* quota or private mode: keep in-memory only */
    }
  }

  return {
    get: () => state,
    set(updater: (s: T) => T) {
      state = updater(state)
      persist()
      listeners.forEach((l) => l())
    },
    subscribe(l: () => void) {
      listeners.add(l)
      return () => listeners.delete(l)
    },
    reset() {
      state = initial
      persist()
      listeners.forEach((l) => l())
    },
  }
}
