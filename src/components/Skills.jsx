import React from 'react'
import { motion } from 'framer-motion'
import { Code2, Database, Brain, BarChart3, Wrench } from 'lucide-react'
import { skillGroups, skillsSection } from '../data/portfolioData.js'
import SectionHeader from './SectionHeader.jsx'

const ICONS = { Code2, Database, Brain, BarChart3, Wrench }

export default function Skills() {
  return (
    <section id="skills" className="relative pl-10 md:pl-24 pr-6 md:pr-12 py-20 md:py-28">
        <SectionHeader eyebrow={skillsSection.eyebrow} heading={skillsSection.heading} sub={skillsSection.sub} />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => {
            const Icon = ICONS[group.icon]
            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
                whileHover={{ y: -4 }}
                className="panel corner-ticks group p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-signal-500/10 text-signal-500">
                    <Icon size={19} />
                  </span>
                  <span className="node-tag">{group.tag}</span>
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold">{group.title}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-ink-border/50 dark:border-ink-border px-2.5 py-1 text-xs font-medium text-ink/75 dark:text-frost/75 transition-colors duration-200 group-hover:border-signal-500/50"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
    </section>
  )
}
