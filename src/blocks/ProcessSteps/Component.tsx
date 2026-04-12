import React from 'react'

import type { ProcessStepsBlock as ProcessStepsBlockProps } from '@/payload-types'

export const ProcessStepsBlock: React.FC<ProcessStepsBlockProps> = ({
  headline,
  sectionLabel,
  steps,
}) => {
  return (
    <section className="bg-bpl-dark-green text-white py-20">
      <div className="container">
        {sectionLabel && (
          <p className="text-bpl-mint text-sm font-semibold uppercase tracking-widest mb-4">
            {sectionLabel}
          </p>
        )}
        {headline && (
          <h2 className="text-[length:var(--text-3xl)] font-bold mb-12">{headline}</h2>
        )}
        {Array.isArray(steps) && steps.length > 0 && (
          <div className="flex flex-col lg:flex-row gap-8">
            {steps.map((step, i) => (
              <div key={i} className="flex-1 flex flex-col gap-3">
                <span className="text-bpl-mint text-5xl font-bold leading-none">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="font-bold text-xl">{step.title}</h3>
                {step.description && (
                  <p className="text-white/70 text-sm">{step.description}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
