import { motion } from 'framer-motion'
import { useRef } from 'react'
import { STOPS } from '../data/countries'
import { useActivateOnView } from '../hooks/useActivateOnView'

const rise = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.15 + i * 0.12, duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
  }),
}

export function Hero({ onEnter }: { onEnter: () => void }) {
  const ref = useRef<HTMLElement>(null)
  useActivateOnView(ref, onEnter)

  return (
    <section
      ref={ref}
      id="top"
      className="flex min-h-svh flex-col justify-end px-6 pt-[52svh] pb-16 sm:px-10 lg:justify-center lg:pt-16 lg:pb-16"
    >
      <div className="rounded-2xl p-5 scroll-paper shadow-lg lg:bg-none lg:bg-transparent lg:p-0 lg:shadow-none">
        <motion.p
          custom={0}
          variants={rise}
          initial="hidden"
          animate="show"
          className="text-sm font-medium tracking-[0.25em] text-cinnabar uppercase"
        >
          Carbon Markets · Policy · Decarbonization
        </motion.p>
        <motion.h1
          custom={1}
          variants={rise}
          initial="hidden"
          animate="show"
          className="mt-4 flex items-center gap-4 font-brush text-5xl leading-[1.05] text-sumi sm:text-7xl xl:text-8xl"
        >
          <span>Wilson Fong</span>
          {/* Red hanko seal: decorative signature mark */}
          <span
            aria-hidden
            className="grid h-12 w-12 shrink-0 rotate-[-4deg] place-items-center rounded-[6px] border-2 border-cinnabar/80 bg-cinnabar font-serif text-[14px] leading-none font-semibold tracking-wide text-paper shadow-[inset_0_0_6px_rgb(0_0_0/0.35)] sm:h-14 sm:w-14 sm:text-sm"
          >
            W·F
          </span>
        </motion.h1>
        <motion.p
          custom={2}
          variants={rise}
          initial="hidden"
          animate="show"
          className="mt-4 max-w-xl text-2xl text-sumi italic"
        >
          Manager at ClimeCo · Expert in Carbon Markets &amp; Policy · Strategic Advisor for
          Decarbonization Initiatives
        </motion.p>
        <motion.div
          custom={3}
          variants={rise}
          initial="hidden"
          animate="show"
          className="mt-6 max-w-xl space-y-4 text-xl leading-relaxed text-sumi-soft"
        >
          <p>
            A seasoned <span className="font-semibold text-sumi">Problem Solver</span> specializing in
            carbon markets, regulatory compliance, and sustainable growth strategies — helping
            businesses thrive in a rapidly evolving economy, AI-enabled market, and regulatory
            landscape.
          </p>
          <p>
            From heavy industry to smart technology, I've led initiatives that strengthen brand
            reputation and stakeholder relationships, positioning businesses as sector leaders through
            compliance, value generation, and practical innovation.
          </p>
        </motion.div>
        <motion.a
          custom={4}
          variants={rise}
          initial="hidden"
          animate="show"
          href="#work"
          className="group mt-10 inline-flex items-center gap-3 text-lg font-medium text-sumi"
        >
          <span className="grid h-10 w-10 place-items-center rounded-full border-2 border-sumi transition-colors group-hover:bg-sumi group-hover:text-paper">
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              ↓
            </motion.span>
          </span>
          Explore work across {STOPS.length} markets
        </motion.a>
      </div>
    </section>
  )
}
