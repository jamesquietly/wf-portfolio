import { motion } from 'framer-motion'
import { useCallback, useRef } from 'react'
import type { Stop } from '../data/countries'
import { useActivateOnView } from '../hooks/useActivateOnView'

type Props = {
  stop: Stop
  index: number
  total: number
  onEnter: (id: string) => void
}

export function CountrySection({ stop, index, total, onEnter }: Props) {
  const ref = useRef<HTMLElement>(null)
  useActivateOnView(
    ref,
    useCallback(() => onEnter(stop.id), [onEnter, stop.id]),
  )

  return (
    <section
      ref={ref}
      id={`stop-${stop.id}`}
      className="flex min-h-[115svh] flex-col justify-end px-6 pt-[56svh] pb-10 sm:px-10 lg:min-h-svh lg:justify-center lg:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-md border border-sumi/20 p-6 scroll-paper shadow-[0_10px_30px_rgb(0_0_0/0.25),0_1px_0_var(--color-paper-edge)] sm:p-8 lg:shadow-[0_6px_18px_rgb(59_36_20/0.18)]"
      >
        <div className="flex items-baseline justify-between gap-4 text-sm tracking-[0.22em] text-cinnabar uppercase">
          <span>{stop.region}</span>
          <span className="tabular-nums">
            {String(index + 1).padStart(2, '0')} / {total}
          </span>
        </div>
        <h2 className="mt-3 font-brush text-5xl text-sumi sm:text-6xl">{stop.name}</h2>

        <ul className="mt-6 space-y-6">
          {stop.projects.map((p, i) => (
            <motion.li
              key={p.title}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ amount: 0.5 }}
              transition={{ delay: 0.15 + i * 0.1, duration: 0.5 }}
              className="ink-stroke pl-5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-xl font-semibold text-sumi">{p.title}</h3>
                <span className="text-base text-sumi-soft italic tabular-nums">
                  {p.role} · {p.year}
                </span>
              </div>
              <p className="mt-2 text-lg leading-relaxed text-sumi-soft">{p.summary}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-sumi/40 px-3 py-0.5 text-sm font-medium text-sumi"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </section>
  )
}
