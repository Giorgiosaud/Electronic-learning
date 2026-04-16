import React from 'react'

import type { ProcessStepsBlock as ProcessStepsBlockProps } from '@/payload-types'

export const ProcessStepsBlock: React.FC<ProcessStepsBlockProps> = ({
  headline,
  sectionLabel,
  steps,
}) => {
  return (
    <section className="bg-bpl-dark-green text-white py-20" aria-label={sectionLabel ?? 'Process'}>
      <div className="container">
        {sectionLabel && (
          <p className="text-bpl-mint text-sm font-semibold uppercase tracking-widest mb-4 scroll-reveal">
            {sectionLabel}
          </p>
        )}
        {headline && (
          <h2 className="text-[length:var(--text-3xl)] font-bold mb-12 scroll-reveal">{headline}</h2>
        )}
        {Array.isArray(steps) && steps.length > 0 && (
          <ol className="flex flex-col lg:flex-row gap-8 scroll-stagger" aria-label="Process steps">
            {steps.map((step, i) => (
              <li key={i} className="flex-1 flex flex-col gap-3">
                <span className="text-bpl-mint text-5xl font-bold leading-none" aria-label={`Step ${i + 1}`}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="font-bold text-xl">{step.title}</h3>
                {step.description && (
                  <p className="text-white/70 text-sm">{step.description}</p>
                )}
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  )
}
