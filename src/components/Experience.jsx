import React from 'react'
import { motion } from 'framer-motion'
import { Factory, Gauge, LineChart, ShieldCheck } from 'lucide-react'
import { experience } from '../data/portfolioData.js'
import SectionHeader from './SectionHeader.jsx'

const ICONS = [Gauge, LineChart, ShieldCheck, Factory]

export default function Experience() {
  return (
    <section id="experience" className="relative pl-10 md:pl-24 pr-6 md:pr-12 py-20 md:py-28">
        <SectionHeader eyebrow={experience.eyebrow} heading="Where the engineering happened" />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="panel corner-ticks p-7 md:p-9"
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-signal-500/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wide text-signal-600 dark:text-signal-400">
                <Factory size={13} /> {experience.role}
              </span>
              <h3 className="mt-3 font-display text-2xl font-semibold">{experience.company}</h3>
              <p className="mt-1 text-sm text-ink/60 dark:text-frost/60">{experience.location}</p>
            </div>
            <span className="rounded-md border border-ink-border/50 dark:border-ink-border px-3 py-1.5 font-mono text-xs text-ink/60 dark:text-frost/60">
              {experience.period}
            </span>
          </div>

          <p className="mt-6 max-w-3xl leading-relaxed text-ink/80 dark:text-frost/80">{experience.summary}</p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {experience.points.map((point, i) => {
              const Icon = ICONS[i % ICONS.length]
              return (
                <div
                  key={point.title}
                  className="rounded-xl border border-ink-border/40 dark:border-ink-border/70 bg-white/40 dark:bg-white/[0.03] p-4"
                >
                  <div className="flex items-center gap-2 text-signal-600 dark:text-signal-400">
                    <Icon size={16} />
                    <p className="font-display text-sm font-semibold text-ink dark:text-frost">{point.title}</p>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink/70 dark:text-frost/70">{point.detail}</p>
                </div>
              )
            })}
          </div>
        </motion.div>
    </section>
  )
}
