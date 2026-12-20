import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion'
import { useCallback, useEffect, useState } from 'react'
import { Contact } from './components/Contact'
import { CountrySection } from './components/CountrySection'
import { Globe } from './components/Globe'
import { Hero } from './components/Hero'
import { ProgressRail } from './components/ProgressRail'
import { Skills } from './components/Skills'
import { STOPS } from './data/countries'
import { useGlobeCamera } from './hooks/useGlobeCamera'

function formatCoord([lng, lat]: [number, number]) {
  const ns = `${Math.abs(lat).toFixed(1)}°${lat >= 0 ? 'N' : 'S'}`
  const ew = `${Math.abs(lng).toFixed(1)}°${lng >= 0 ? 'E' : 'W'}`
  return `${ns}  ${ew}`
}

export default function App() {
  const camera = useGlobeCamera()
  const { flyTo, idle } = camera
  const reduceMotion = useReducedMotion()
  const [activeId, setActiveId] = useState<string | null>(null)
  const activeIndex = STOPS.findIndex((s) => s.id === activeId)
  const active = activeIndex >= 0 ? STOPS[activeIndex] : null

  useEffect(() => {
    if (active) flyTo(active.center, active.zoom)
    else idle()
  }, [active, flyTo, idle])

  const clearActive = useCallback(() => setActiveId(null), [])

  const scrollToStop = useCallback(
    (id: string) => {
      document
        .getElementById(`stop-${id}`)
        ?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' })
    },
    [reduceMotion],
  )

  return (
    <MotionConfig reducedMotion="user">
    <div className="relative">
      {/* Globe stays fixed: top of the screen on mobile, right side on desktop */}
      <div className="pointer-events-none fixed inset-x-0 top-0 h-[58svh] lg:inset-y-0 lg:left-[42%] lg:h-svh">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#0e2232_0%,transparent_65%)]" />
        <div className="pointer-events-auto absolute inset-0">
          <Globe camera={camera} active={active} onSelect={scrollToStop} />
        </div>
        {/* Soften the seam between the content column and the globe on desktop */}
        <div className="absolute inset-y-0 left-0 hidden w-32 bg-gradient-to-r from-ink to-transparent lg:block" />

        <div className="absolute top-5 left-6 sm:left-10 lg:top-10 lg:left-10">
          <AnimatePresence mode="wait">
            {active && (
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
              >
                <p className="text-[11px] tracking-[0.2em] text-accent uppercase tabular-nums">
                  {String(activeIndex + 1).padStart(2, '0')} / {STOPS.length} · {active.region}
                </p>
                <p className="mt-1 font-display text-2xl font-semibold lg:text-3xl">{active.name}</p>
                <p className="mt-1 font-mono text-[11px] text-muted">{formatCoord(active.center)}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <ProgressRail activeId={activeId} onSelect={scrollToStop} />

      <main className="relative z-10 lg:min-h-svh lg:w-[42%] lg:scroll-paper lg:shadow-[8px_0_24px_rgb(0_0_0/0.45)]">
        <Hero onEnter={clearActive} />
        <Skills onEnter={clearActive} />
        <div id="work" className="px-6 pt-24 sm:px-10">
          <div className="rounded-2xl p-5 scroll-paper shadow-lg lg:bg-none lg:bg-transparent lg:p-0 lg:shadow-none">
            <p className="text-sm font-medium tracking-[0.25em] text-cinnabar uppercase">Global footprint</p>
            <h2 className="mt-3 font-brush text-4xl text-sumi sm:text-5xl">Where the work has been</h2>
            <p className="mt-3 max-w-md text-xl text-sumi-soft">
              Scroll to travel across {STOPS.length} markets, or pick a country on the globe.
            </p>
          </div>
        </div>
        {STOPS.map((stop, i) => (
          <CountrySection
            key={stop.id}
            stop={stop}
            index={i}
            total={STOPS.length}
            onEnter={setActiveId}
          />
        ))}
        <Contact onEnter={clearActive} />
      </main>
    </div>
    </MotionConfig>
  )
}
