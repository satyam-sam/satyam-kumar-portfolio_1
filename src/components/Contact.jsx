import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Linkedin, Github, Download, Copy, Check } from 'lucide-react'
import { profile, contactSection } from '../data/portfolioData.js'
import SectionHeader from './SectionHeader.jsx'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard API unavailable — silently ignore, mailto link still works
    }
  }

  return (
    <section id="contact" className="relative pl-10 md:pl-24 pr-6 md:pr-12 py-20 md:py-28">
        <SectionHeader eyebrow={contactSection.eyebrow} heading={contactSection.heading} sub={contactSection.sub} />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="panel corner-ticks p-7 md:p-10"
        >
          <div className="grid gap-6 md:grid-cols-2">
            <ContactRow
              icon={<Mail size={18} />}
              label="Email"
              value={profile.email}
              href={`mailto:${profile.email}`}
              action={
                <button
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="rounded-md border border-ink-border/50 dark:border-ink-border p-2 text-ink/60 dark:text-frost/60 transition-colors hover:text-signal-500"
                >
                  {copied ? <Check size={15} className="text-signal-500" /> : <Copy size={15} />}
                </button>
              }
            />
            <ContactRow
              icon={<Linkedin size={18} />}
              label="LinkedIn"
              value="satyam-kumar"
              href={profile.linkedin}
              external
            />
            <ContactRow
              icon={<Github size={18} />}
              label="GitHub"
              value="satyam-sam"
              href={profile.github}
              external
            />
            <ContactRow
              icon={<Download size={18} />}
              label="Resume"
              value="Download PDF"
              href={profile.resumeUrl}
              download
            />
          </div>
        </motion.div>
    </section>
  )
}

function ContactRow({ icon, label, value, href, external, download, action }) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-ink-border/40 dark:border-ink-border/70 bg-white/40 dark:bg-white/[0.03] px-5 py-4">
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noreferrer' : undefined}
        download={download || undefined}
        className="flex items-center gap-3 min-w-0"
      >
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-signal-500/10 text-signal-500">
          {icon}
        </span>
        <span className="min-w-0">
          <span className="block text-[11px] uppercase tracking-wide text-ink/50 dark:text-frost/50">{label}</span>
          <span className="block truncate font-medium text-ink dark:text-frost">{value}</span>
        </span>
      </a>
      {action}
    </div>
  )
}
