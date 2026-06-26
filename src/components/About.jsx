import React from 'react'
import { motion } from 'framer-motion'
import { about } from '../data/portfolioData.js'
import SectionHeader from './SectionHeader.jsx'

export default function About() {
  return (
    <section id="about" className="relative pl-10 md:pl-24 pr-6 md:pr-12 py-20 md:py-28">
        <SectionHeader eyebrow={about.eyebrow} heading={about.heading} />

        <div className="grid gap-10 md:grid-cols-[1.6fr_1fr]">
          <div className="space-y-5">
            {about.paragraphs.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="leading-relaxed text-ink/80 dark:text-frost/80"
              >
                {p}
              </motion.p>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="panel corner-ticks h-fit space-y-5 p-6"
          >
            <p className="node-tag">PROFILE READOUT</p>
            {about.highlights.map((h) => (
              <div key={h.label} className="border-t border-ink-border/40 dark:border-ink-border pt-3 first:border-t-0 first:pt-0">
                <p className="text-[11px] uppercase tracking-wide text-ink/50 dark:text-frost/50">{h.label}</p>
                <p className="mt-1 font-display text-base font-semibold">{h.value}</p>
              </div>
            ))}
          </motion.div>
        </div>
    </section>
  )
}
