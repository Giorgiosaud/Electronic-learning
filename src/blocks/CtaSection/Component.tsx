import React from 'react'

import type { CtaSectionBlock as CtaSectionBlockProps } from '@/payload-types'

import { CMSLink } from '@/components/common/Link'

export const CtaSectionBlock: React.FC<CtaSectionBlockProps> = ({
  background,
  eyebrow,
  headline,
  link: ctaLink,
  subtext,
}) => {
  const bgClass =
    background === 'cream'
      ? 'bg-bpl-cream text-bpl-dark'
      : background === 'mint'
        ? 'bg-bpl-mint text-bpl-dark'
        : 'bg-bpl-dark-green text-white'

  return (
    <section className={`py-24 ${bgClass}`} aria-label={headline ?? 'Call to action'}>
      <div className="container text-center max-w-3xl mx-auto">
        {eyebrow && (
          <p className="text-bpl-mint text-sm font-semibold uppercase tracking-widest mb-4 scroll-reveal">
            {eyebrow}
          </p>
        )}
        {headline && (
          <h2 className="text-[length:var(--text-3xl)] font-bold mb-6 scroll-reveal">{headline}</h2>
        )}
        {subtext && <p className="text-lg opacity-80 mb-10 scroll-reveal no-measure mx-auto">{subtext}</p>}
        {ctaLink?.label && (
          <div className="scroll-reveal">
            <CMSLink size="lg" {...ctaLink} />
          </div>
        )}
      </div>
    </section>
  )
}
