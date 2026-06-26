import React from 'react'
import { profile } from '../data/portfolioData.js'

export default function Footer() {
  return (
    <footer className="relative pl-10 md:pl-24 pr-6 md:pr-12 py-10 border-t border-ink-border/40 dark:border-ink-border">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <p className="font-mono text-[11px] uppercase tracking-widest text-ink/45 dark:text-frost/45">
          END OF LINE — © {new Date().getFullYear()} {profile.name}
        </p>
        <p className="text-xs text-ink/45 dark:text-frost/45">Built with React, Tailwind CSS &amp; Framer Motion.</p>
      </div>
    </footer>
  )
}
