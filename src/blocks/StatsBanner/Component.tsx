import React from 'react'

import type { StatsBannerBlock as StatsBannerBlockProps } from '@/payload-types'

export const StatsBannerBlock: React.FC<StatsBannerBlockProps> = ({ background, stats }) => {
  const isDark = background === 'darkGreen'

  return (
    <section
      className={`py-16 ${isDark ? 'bg-bpl-dark-green text-white' : 'bg-bpl-mint text-bpl-dark'}`}
    >
      <div className="container">
        {Array.isArray(stats) && stats.length > 0 && (
          <div className="flex flex-wrap justify-center gap-12">
            {stats.map((stat, i) => (
              <div key={i} className="flex flex-col items-center gap-1 text-center">
                <span className="text-5xl font-bold leading-none">{stat.value}</span>
                <span className="text-sm uppercase tracking-widest opacity-80">{stat.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
