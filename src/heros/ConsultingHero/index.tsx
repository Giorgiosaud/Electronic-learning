'use client'
import React, { useEffect } from 'react'

import type { Page } from '@/payload-types'

import { CMSLink } from '@/components/common/Link'
import { Media } from '@/components/common/Media'
import { useHeaderTheme } from '@/providers/HeaderTheme'

export const ConsultingHero: React.FC<Page['hero']> = ({
  eyebrow,
  headline,
  heroVariant,
  links,
  media,
  subheadline,
}) => {
  const { setHeaderTheme } = useHeaderTheme()

  const isCompact = heroVariant === 'compact'

  useEffect(() => {
    if (!isCompact) {
      setHeaderTheme('dark')
    }
  })

  if (isCompact) {
    return (
      <div className="bg-bpl-dark-green text-white py-20">
        <div className="container">
          {eyebrow && (
            <p className="text-bpl-mint text-sm font-semibold uppercase tracking-widest mb-4 animate-[fadeInUp_0.5s_ease_both]">
              {eyebrow}
            </p>
          )}
          {headline && (
            <h1 className="text-[length:var(--text-4xl)] font-bold leading-tight mb-4 animate-[fadeInUp_0.5s_0.1s_ease_both]">
              {headline}
            </h1>
          )}
          {subheadline && (
            <p className="text-white/80 text-lg max-w-2xl animate-[fadeInUp_0.5s_0.2s_ease_both]">
              {subheadline}
            </p>
          )}
        </div>
      </div>
    )
  }

  return (
    <div
      className="relative -mt-[10.4rem] flex min-h-screen items-center justify-center text-white overflow-hidden"
      data-theme="dark"
    >
      {media && typeof media === 'object' && (
        <Media fill imgClassName="grayscale object-cover -z-10 scale-105 animate-[slowZoom_8s_ease_forwards]" priority resource={media} />
      )}
      <div className="absolute inset-0 bg-black/50 -z-[5]" />
      <div className="container z-10 relative text-center px-4">
        {eyebrow && (
          <p className="text-bpl-mint text-sm font-semibold uppercase tracking-widest mb-6 animate-[fadeInUp_0.6s_ease_both]">
            {eyebrow}
          </p>
        )}
        {headline && (
          <h1 className="text-[length:var(--text-display)] font-bold leading-tight mb-6 animate-[fadeInUp_0.6s_0.15s_ease_both]">
            {headline}
          </h1>
        )}
        {subheadline && (
          <p className="text-white/80 text-xl max-w-2xl mx-auto mb-10 animate-[fadeInUp_0.6s_0.3s_ease_both]">
            {subheadline}
          </p>
        )}
        {Array.isArray(links) && links.length > 0 && (
          <div className="flex flex-row items-center justify-center gap-4 flex-wrap animate-[fadeInUp_0.6s_0.45s_ease_both]">
            {links.map(({ link }, i) => (
              <CMSLink key={i} size="lg" {...link} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
