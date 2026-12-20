import { motion } from 'framer-motion'
import { STOPS } from '../data/countries'

type Props = {
  activeId: string | null
  onSelect: (id: string) => void
}

export function ProgressRail({ activeId, onSelect }: Props) {
  return (
    <nav
      aria-label="Countries"
      className="pointer-events-auto fixed top-1/2 right-6 z-20 hidden -translate-y-1/2 lg:block"
    >
      <ol className="space-y-2">
        {STOPS.map((s) => {
          const isActive = s.id === activeId
          return (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => onSelect(s.id)}
                aria-current={isActive ? 'true' : undefined}
                className={`group flex w-full items-center justify-end gap-3.5 py-1 text-right text-sm transition-colors ${
                  isActive ? 'text-text' : 'text-muted/70 hover:text-text'
                }`}
              >
                <span>{s.name}</span>
                <span className="relative grid h-3 w-3 place-items-center">
                  <span className="h-2 w-2 rounded-full bg-line group-hover:bg-muted" />
                  {isActive && (
                    <motion.span
                      layoutId="rail-dot"
                      className="absolute h-3.5 w-3.5 rounded-full bg-accent"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </span>
              </button>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
