import React from 'react'
import { motion } from 'framer-motion'

export default function SectionHeader({ eyebrow, heading, sub }) {
  return (
    <div className="relative mb-10 md:mb-14">
      {/* Node marker — sits exactly on the process rail */}
      <span className="absolute left-[-1.875rem] md:left-[-3.875rem] top-1.5 h-3 w-3 rounded-full border-2 border-signal-500 bg-frost dark:bg-ink" />
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5 }}
        className="node-tag"
      >
        {eyebrow}
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5, delay: 0.05 }}
        className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight"
      >
        {heading}
      </motion.h2>
      {sub && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-3 max-w-2xl text-ink/70 dark:text-frost/70"
        >
          {sub}
        </motion.p>
      )}
    </div>
  )
}
