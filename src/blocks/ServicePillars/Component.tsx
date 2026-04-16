import React from 'react'

import type { ServicePillarsBlock as ServicePillarsBlockProps } from '@/payload-types'

import { CMSLink } from '@/components/common/Link'

export const ServicePillarsBlock: React.FC<ServicePillarsBlockProps> = ({
  headline,
  pillars,
  sectionLabel,
}) => {
  return (
    <section className="bg-bpl-cream py-20" aria-label={sectionLabel ?? 'Services'}>
      <div className="container">
        {sectionLabel && (
          <p className="text-bpl-mint text-sm font-semibold uppercase tracking-widest mb-4 scroll-reveal">
            {sectionLabel}
          </p>
        )}
        {headline && (
          <h2 className="text-[length:var(--text-3xl)] font-bold mb-12 scroll-reveal">{headline}</h2>
        )}
        {Array.isArray(pillars) && pillars.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 scroll-stagger">
            {pillars.map((pillar, i) => (
              <div key={i} className="flex flex-col gap-4">
                {pillar.icon && (
                  <div
                    className="w-12 h-12 rounded-full bg-bpl-mint flex items-center justify-center text-bpl-dark font-bold text-lg"
                    aria-hidden="true"
                  >
                    {pillar.icon}
                  </div>
                )}
                <h3 className="font-bold text-lg">{pillar.title}</h3>
                {pillar.description && (
                  <p className="text-sm text-gray-600">{pillar.description}</p>
                )}
                {pillar.link?.label && (
                  <CMSLink appearance="inline" {...pillar.link} />
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
