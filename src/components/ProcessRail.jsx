import React from 'react'

/**
 * The page's signature visual: a continuous vertical "process line" — styled
 * after a P&ID (piping & instrumentation diagram) — that runs behind every
 * section, with small glowing markers pulsing down it like material moving
 * through a line. It physically connects Hero → About → ... → Contact,
 * reinforcing the idea of a single engineering process carried through to
 * a data career.
 */
export default function ProcessRail() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 left-4 md:left-10 w-px"
    >
      <div className="relative h-full w-px bg-gradient-to-b from-transparent via-ink-border dark:via-ink-border to-transparent">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="absolute left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-signal-400 shadow-glow animate-flow-pulse"
            style={{ animationDelay: `${i * 1.15}s` }}
          />
        ))}
      </div>
    </div>
  )
}
