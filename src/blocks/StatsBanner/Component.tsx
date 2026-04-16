import React from 'react'

import type { StatsBannerBlock as StatsBannerBlockProps } from '@/payload-types'

/** Extract leading integer from a stat value string like "200+", "98%", "15" */
function extractNumber(value: string): number | null {
  const match = value.match(/^(\d+)/)
  return match ? parseInt(match[1], 10) : null
}

/** Suffix after the leading number, e.g. "+" from "200+" */
function extractSuffix(value: string): string {
  return value.replace(/^\d+/, '')
}

export const StatsBannerBlock: React.FC<StatsBannerBlockProps> = ({ background, stats }) => {
  const isDark = background === 'darkGreen'

  return (
    <section
      className={`py-16 ${isDark ? 'bg-bpl-dark-green text-white' : 'bg-bpl-mint text-bpl-dark'}`}
      aria-label="Key statistics"
    >
      <div className="container">
        {Array.isArray(stats) && stats.length > 0 && (
          <dl className="flex flex-wrap justify-center gap-12 scroll-stagger">
            {stats.map((stat, i) => {
              const num = extractNumber(stat.value)
              const suffix = extractSuffix(stat.value)
              const isNumeric = num !== null

              return (
                <div key={i} className="flex flex-col items-center gap-1 text-center">
                  <dt className="text-5xl font-bold leading-none">
                    {isNumeric ? (
                      <>
                        <span
                          className="stat-number"
                          style={{ '--stat-target': num } as React.CSSProperties}
                          aria-hidden="true"
                        />
                        {suffix && <span aria-hidden="true">{suffix}</span>}
                        <span className="sr-only">{stat.value}</span>
                      </>
                    ) : (
                      stat.value
                    )}
                  </dt>
                  <dd className="text-sm uppercase tracking-widest opacity-80">{stat.label}</dd>
                </div>
              )
            })}
          </dl>
        )}
      </div>
    </section>
  )
}
