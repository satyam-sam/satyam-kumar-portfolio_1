import React from 'react'
import { motion } from 'framer-motion'
import { HandCoins, Sparkles, Trophy } from 'lucide-react'
import { achievements, achievementsSection } from '../data/portfolioData.js'
import SectionHeader from './SectionHeader.jsx'

const ICONS = { HandCoins, Sparkles, Trophy }

export default function Achievements() {
  return (
    <section id="achievements" className="relative pl-10 md:pl-24 pr-6 md:pr-12 py-20 md:py-28">
        <SectionHeader
          eyebrow={achievementsSection.eyebrow}
          heading={achievementsSection.heading}
          sub={achievementsSection.sub}
        />

        <div className="grid gap-5 sm:grid-cols-3">
          {achievements.map((item, i) => {
            const Icon = ICONS[item.icon]
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="panel corner-ticks p-6"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-gauge-500/10 text-gauge-600 dark:text-gauge-400">
                  <Icon size={18} />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold leading-snug">{item.title}</h3>
                <p className="mt-1 text-xs font-medium text-signal-600 dark:text-signal-400">{item.org}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink/70 dark:text-frost/70">{item.detail}</p>
              </motion.div>
            )
          })}
        </div>
    </section>
  )
}
