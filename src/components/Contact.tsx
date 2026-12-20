import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useActivateOnView } from '../hooks/useActivateOnView'

const YEAR = new Date().getFullYear()

export function Contact({ onEnter }: { onEnter: () => void }) {
  const ref = useRef<HTMLElement>(null)
  useActivateOnView(ref, onEnter)

  return (
    <section
      ref={ref}
      id="contact"
      className="flex min-h-svh flex-col justify-end px-6 pt-[56svh] pb-10 sm:px-10 lg:justify-center lg:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7 }}
        className="rounded-2xl p-5 scroll-paper shadow-lg lg:bg-none lg:bg-transparent lg:p-0 lg:shadow-none"
      >
        <h2 className="font-brush text-5xl leading-tight text-sumi sm:text-6xl">
          Let's turn climate ambition into action.
        </h2>
        <p className="mt-4 max-w-md text-xl text-sumi-soft">
          Open to conversations on carbon market strategy, compliance, and decarbonization programs.
        </p>
        {/* TODO: replace placeholder links */}
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="https://www.linkedin.com/in/mrwilsonfong/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-[4px] bg-cinnabar px-6 py-3 text-lg font-semibold text-paper shadow-[inset_0_0_6px_rgb(0_0_0/0.3)] transition-opacity hover:opacity-90"
          >
            Connect on LinkedIn
          </a>
          <a
            href="#"
            className="rounded-[4px] border-2 border-sumi px-6 py-3 text-lg font-semibold text-sumi transition-colors hover:bg-sumi hover:text-paper"
          >
            Email
          </a>
        </div>
        <p className="mt-16 text-base text-sumi-soft">© {YEAR} Wilson Fong</p>
      </motion.div>
    </section>
  )
}
