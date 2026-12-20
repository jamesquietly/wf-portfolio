import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useActivateOnView } from '../hooks/useActivateOnView'

const SKILLS = [
  {
    title: 'Carbon Markets',
    body: 'Global compliance, trading, and voluntary programs (offsets and insets), including Canada and California.',
  },
  {
    title: 'Regulatory Compliance',
    body: 'Environmental regulation and policy expertise that keeps businesses compliant while minimizing impact.',
  },
  {
    title: 'Go-to-Market Strategy',
    body: 'Go-to-market plans that align sustainability objectives with competitive advantage.',
  },
  {
    title: 'Sustainability & Decarbonization',
    body: 'GHG management, transition planning, climate risk, and corporate programs: long-term ambition turned into actionable pathways.',
  },
  {
    title: 'Strategic Planning & Risk',
    body: 'Climate risk and scenario analysis, plus regulatory and market risk assessment, for resilient long-term decisions.',
  },
  {
    title: 'Communications & Stakeholders',
    body: 'Making complex climate issues clear for executives, regulators, industry groups, and cross-functional teams.',
  },
]

export function Skills({ onEnter }: { onEnter: () => void }) {
  const ref = useRef<HTMLElement>(null)
  useActivateOnView(ref, onEnter)

  return (
    <section ref={ref} id="expertise" className="px-6 pt-[52svh] pb-24 sm:px-10 lg:pt-24">
      <div className="rounded-2xl p-5 scroll-paper shadow-lg lg:bg-none lg:bg-transparent lg:p-0 lg:shadow-none">
        <h2 className="font-brush text-4xl text-sumi sm:text-5xl">Key skills &amp; expertise</h2>
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {SKILLS.map((s, i) => (
            <motion.article
              key={s.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: (i % 2) * 0.08 + Math.floor(i / 2) * 0.06, duration: 0.6 }}
              className="rounded-md border border-sumi/25 bg-paper/60 p-5 shadow-[inset_0_0_0_3px_var(--color-paper),inset_0_0_0_4px_rgb(26_22_18/0.12)]"
            >
              <span className="inline-grid h-7 w-7 place-items-center rounded-[3px] bg-cinnabar font-serif text-[13px] font-semibold text-paper tabular-nums">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-3 text-xl font-semibold text-sumi">{s.title}</h3>
              <p className="mt-2 text-lg leading-relaxed text-sumi-soft">{s.body}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
