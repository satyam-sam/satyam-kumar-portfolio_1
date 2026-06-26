import React from 'react'
import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { education } from '../data/portfolioData.js'
import SectionHeader from './SectionHeader.jsx'

export default function Education() {
  return (
    <section id="education" className="relative pl-10 md:pl-24 pr-6 md:pr-12 py-20 md:py-28">
        <SectionHeader eyebrow={education.eyebrow} heading="Where the system was designed" />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="panel corner-ticks flex flex-col gap-5 p-7 md:flex-row md:items-center md:justify-between md:p-9"
        >
          <div className="flex items-start gap-4">
            <span className="mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-signal-500/10 text-signal-500">
              <GraduationCap size={22} />
            </span>
            <div>
              <h3 className="font-display text-xl font-semibold">{education.institution}</h3>
              <p className="mt-1 text-ink/75 dark:text-frost/75">{education.degree}</p>
              <p className="mt-1 text-sm text-ink/55 dark:text-frost/55">{education.minor}</p>
            </div>
          </div>
          <span className="self-start rounded-md border border-ink-border/50 dark:border-ink-border px-3 py-1.5 font-mono text-xs text-ink/60 dark:text-frost/60 md:self-center">
            {education.period}
          </span>
        </motion.div>
    </section>
  )
}
