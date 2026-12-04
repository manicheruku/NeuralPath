import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { search } from '@/lib/search'
import { statusOf, useProgress } from '@/store/progress'
import { StatusMark } from '@/components/ui/StatusMark'

export function SearchPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState('')
  const [cursor, setCursor] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()
  const progress = useProgress()
  const listId = useId()
  const hits = useMemo(() => search(q), [q])

  useEffect(() => {
    if (open) {
      setQ('')
      setCursor(0)
      requestAnimationFrame(() => inputRef.current?.focus())
    }
  }, [open])

  useEffect(() => setCursor(0), [q])

  const go = (lessonId: string) => {
    onClose()
    navigate(`/lesson/${lessonId}`)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
          style={{ background: 'color-mix(in srgb, var(--bg-sunk) 82%, transparent)' }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search the curriculum"
            className="w-full max-w-[640px] border border-line-strong bg-bg shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]"
            initial={{ y: -8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -8, opacity: 0 }}
            transition={{ duration: 0.18, ease: [0.2, 0.7, 0.2, 1] }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') onClose()
              if (e.key === 'ArrowDown') (e.preventDefault(), setCursor((c) => Math.min(c + 1, hits.length - 1)))
              if (e.key === 'ArrowUp') (e.preventDefault(), setCursor((c) => Math.max(c - 1, 0)))
              if (e.key === 'Enter' && hits[cursor]) go(hits[cursor].lessonId)
            }}
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              <span className="label">Find</span>
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                role="combobox"
                aria-expanded={hits.length > 0}
                aria-controls={listId}
                aria-activedescendant={hits[cursor] ? `${listId}-${cursor}` : undefined}
                placeholder="gradient descent, attention, chunking…"
                className="serif h-14 w-full bg-transparent text-[20px] text-ink outline-none placeholder:text-ink-3"
              />
              <kbd className="label border border-line px-1.5 py-1">esc</kbd>
            </div>
            <ul id={listId} role="listbox" className="scroll-thin m-0 max-h-[50vh] list-none overflow-y-auto p-0">
              {hits.map((h, i) => (
                <li
                  key={h.lessonId}
                  id={`${listId}-${i}`}
                  role="option"
                  aria-selected={i === cursor}
                  onMouseMove={() => setCursor(i)}
                  onClick={() => go(h.lessonId)}
                  className={`flex cursor-pointer items-center gap-3 border-l-2 px-4 py-2.5 ${i === cursor ? 'border-signal bg-raised' : 'border-transparent'}`}
                >
                  <StatusMark status={statusOf(progress, h.lessonId)} />
                  <div className="min-w-0">
                    <div className="serif truncate text-[17px] leading-tight">{h.title}</div>
                    <div className="label mt-1 truncate !normal-case !tracking-normal">{h.trail}</div>
                  </div>
                </li>
              ))}
              {q.trim() && hits.length === 0 && (
                <li className="px-4 py-8 text-center text-ink-2">
                  Nothing in the curriculum matches “{q.trim()}”. Try a broader word, like “regression” or “embedding”.
                </li>
              )}
              {!q.trim() && <li className="px-4 py-6 text-ink-2">Search all lessons by title, module or learning path.</li>}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
