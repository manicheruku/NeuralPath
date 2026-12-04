import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { NavList, RouteSpine, Wordmark } from './Rail'
import { SearchPalette } from './SearchPalette'
import { updateSettings, useSettings } from '@/store/settings'
import { overall, useProgress } from '@/store/progress'

function ThemeToggle() {
  const { theme } = useSettings()
  const next = theme === 'dark' ? 'light' : 'dark'
  return (
    <button
      onClick={() => updateSettings({ theme: next })}
      aria-label={`Switch to ${next} theme`}
      className="grid h-9 w-9 place-items-center border border-line text-ink-2 transition-colors hover:border-line-strong hover:text-ink"
    >
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
        <circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" strokeWidth="1.3" />
        <path d="M8 2 A6 6 0 0 1 8 14 Z" fill="currentColor" />
      </svg>
    </button>
  )
}

export function Shell() {
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const progress = useProgress()
  const pct = overall(progress).ratio * 100

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[248px_1fr]">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:bg-signal focus:px-3 focus:py-2 focus:text-signal-ink">
        Skip to content
      </a>

      {/* Desktop rail */}
      <aside className="scroll-thin sticky top-0 hidden h-screen flex-col justify-between overflow-y-auto border-r border-line px-6 py-7 lg:flex">
        <div className="space-y-9">
          <Wordmark />
          <NavList />
        </div>
        <div className="space-y-6 pt-8">
          <RouteSpine />
          <div className="border-t border-line pt-4">
            <div className="flex items-baseline justify-between">
              <span className="label">Overall</span>
              <span className="font-mono tnum text-[12px] text-ink-2">{pct.toFixed(pct > 0 && pct < 10 ? 1 : 0)}%</span>
            </div>
          </div>
        </div>
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-line bg-bg/90 px-4 backdrop-blur-sm sm:px-8 lg:px-12">
          <div className="lg:hidden">
            <Wordmark />
          </div>
          <div className="hidden lg:block" id="crumb-slot" />
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearchOpen(true)}
              className="flex h-9 items-center gap-3 border border-line px-3 text-ink-2 transition-colors hover:border-line-strong hover:text-ink"
              aria-label="Search the curriculum (Ctrl K)"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
                <circle cx="6" cy="6" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.3" />
                <path d="m9.2 9.2 3 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
              </svg>
              <span className="hidden text-[13px] sm:inline">Search lessons</span>
              <kbd className="label hidden border border-line px-1.5 py-1 sm:inline">Ctrl K</kbd>
            </button>
            <ThemeToggle />
            <button
              className="grid h-9 w-9 place-items-center border border-line text-ink-2 lg:hidden"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
                <path d={menuOpen ? 'M3 3l10 10M13 3L3 13' : 'M2 5h12M2 11h12'} stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </header>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              className="fixed inset-x-0 top-14 z-20 border-b border-line bg-bg px-6 py-5 lg:hidden"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.16 }}
            >
              <NavList onNavigate={() => setMenuOpen(false)} />
            </motion.div>
          )}
        </AnimatePresence>

        <main id="main" className="px-4 pb-24 pt-8 sm:px-8 lg:px-12">
          <Outlet />
        </main>
      </div>

      <SearchPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  )
}
