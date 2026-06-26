import React from 'react'
import { motion } from 'framer-motion'
import { Github, HeartPulse, Home, LayoutDashboard, FlaskConical, ArrowUpRight } from 'lucide-react'
import { projects, projectsSection, projectCategories } from '../data/portfolioData.js'
import SectionHeader from './SectionHeader.jsx'

const ICONS = { HeartPulse, Home, LayoutDashboard, FlaskConical }

export default function Projects() {
  return (
    <section id="projects" className="relative pl-10 md:pl-24 pr-6 md:pr-12 py-20 md:py-28">
      <SectionHeader eyebrow={projectsSection.eyebrow} heading={projectsSection.heading} sub={projectsSection.sub} />

      <div className="space-y-14">
        {projectCategories.map((category) => {
          const items = projects.filter((p) => p.category === category.id)
          if (items.length === 0) return null

          return (
            <div key={category.id}>
              <h3 className="mb-5 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-signal-600 dark:text-signal-400">
                <span className="h-1.5 w-1.5 rounded-full bg-signal-500" />
                {category.label}
              </h3>

              <div className="grid gap-6 sm:grid-cols-2">
                {items.map((project, i) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={i}
                    spanFull={items.length === 1}
                  />
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

function ProjectCard({ project, index, spanFull }) {
  const Icon = ICONS[project.icon]

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay: (index % 2) * 0.1 }}
      whileHover={{ y: -6 }}
      className={`panel corner-ticks group flex flex-col p-6 transition-shadow duration-300 hover:shadow-glow ${
        spanFull ? 'sm:col-span-2' : ''
      }`}
    >
      <div className="flex items-center justify-between">
        <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-signal-500/10 text-signal-500">
          <Icon size={20} />
        </span>
        {project.isResearch ? (
          <span className="rounded-full bg-gauge-500/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wide text-gauge-600 dark:text-gauge-400">
            Research
          </span>
        ) : (
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            aria-label={`View ${project.title} on GitHub`}
            className="inline-flex items-center gap-1 rounded-lg p-2 text-ink/60 dark:text-frost/60 transition-colors hover:text-signal-500"
          >
            <Github size={18} />
          </a>
        )}
      </div>

      <h3 className="mt-4 font-display text-lg font-semibold leading-snug">{project.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/70 dark:text-frost/70">{project.description}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-md bg-ink/5 dark:bg-white/5 px-2.5 py-1 font-mono text-[11px] text-ink/65 dark:text-frost/65"
          >
            {tech}
          </span>
        ))}
      </div>

      {!project.isResearch && (
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-signal-600 dark:text-signal-400 transition-colors group-hover:text-signal-500"
        >
          View on GitHub{' '}
          <ArrowUpRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      )}
    </motion.article>
  )
}
