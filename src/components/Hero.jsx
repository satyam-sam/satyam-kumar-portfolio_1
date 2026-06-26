import React from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data/portfolioData.js'

export default function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden pl-10 md:pl-24 pr-6 md:pr-12 pt-28 pb-20"
    >
      {/* Ambient background: blueprint grid + soft radial glow, signature-adjacent but quiet */}
      <div className="pointer-events-none absolute inset-0 bg-grid-light dark:bg-grid bg-grid-cell [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,black,transparent)]" />
      <div className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-signal-500/20 blur-[120px]" />

      <div className="relative">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="node-tag"
        >
          NODE 00 — START OF LINE
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-4 text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.05]"
        >
          {profile.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-5 max-w-2xl text-lg md:text-xl font-medium text-signal-600 dark:text-signal-400"
        >
          {profile.tagline}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-5 max-w-2xl text-base md:text-lg leading-relaxed text-ink/75 dark:text-frost/75"
        >
          {profile.intro}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-9 flex flex-wrap items-center gap-3"
        >
          <a href={profile.resumeUrl} download className="btn-primary">
            Download Resume
          </a>
          <button onClick={() => scrollTo('projects')} className="btn-secondary">
            View Projects
          </button>
          <button onClick={() => scrollTo('contact')} className="btn-secondary">
            Contact Me
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mt-8 flex items-center gap-4 text-ink/60 dark:text-frost/60"
        >
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-signal-500 transition-colors">
            <Github size={19} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-signal-500 transition-colors">
            <Linkedin size={19} />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className="hover:text-signal-500 transition-colors">
            <Mail size={19} />
          </a>
        </motion.div>

        {/* Instrument-style status readout — a quiet nod to the process-control aesthetic */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="panel corner-ticks mt-12 inline-flex flex-wrap gap-x-8 gap-y-3 px-6 py-4"
        >
          <ReadoutItem label="STATUS" value="Open to opportunities" live />
          <ReadoutItem label="FOCUS" value="Data Analyst / ML Engineer" />
          <ReadoutItem label="BASE" value="NIT Warangal" />
        </motion.div>
      </div>

      <motion.button
        onClick={() => scrollTo('about')}
        aria-label="Scroll to about section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-8 left-10 md:left-24 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-ink/50 dark:text-frost/50 hover:text-signal-500 transition-colors"
      >
        Scroll <ArrowDown size={14} className="animate-bounce" />
      </motion.button>
    </section>
  )
}

function ReadoutItem({ label, value, live }) {
  return (
    <div className="flex flex-col">
      <span className="node-tag flex items-center gap-1.5">
        {live && <span className="h-1.5 w-1.5 rounded-full bg-signal-500 animate-blink" />}
        {label}
      </span>
      <span className="mt-1 text-sm font-medium text-ink dark:text-frost">{value}</span>
    </div>
  )
}
