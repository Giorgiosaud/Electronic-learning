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
    <section className={`py-24 ${bgClass}`}>
      <div className="container text-center max-w-3xl mx-auto">
        {eyebrow && (
          <p className="text-bpl-mint text-sm font-semibold uppercase tracking-widest mb-4">
            {eyebrow}
          </p>
        )}
        {headline && (
          <h2 className="text-[length:var(--text-3xl)] font-bold mb-6">{headline}</h2>
        )}
        {subtext && <p className="text-lg opacity-80 mb-10">{subtext}</p>}
        {ctaLink?.label && <CMSLink size="lg" {...ctaLink} />}
      </div>
    </section>
  )
}
