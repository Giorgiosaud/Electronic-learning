import React from 'react'

import type { TeamGridBlock as TeamGridBlockProps } from '@/payload-types'

import { Media } from '@/components/common/Media'

export const TeamGridBlock: React.FC<TeamGridBlockProps> = ({ headline, members, sectionLabel }) => {
  return (
    <section className="bg-bpl-cream py-20" aria-label={sectionLabel ?? 'Team'}>
      <div className="container">
        {sectionLabel && (
          <p className="text-bpl-mint text-sm font-semibold uppercase tracking-widest mb-4 scroll-reveal">
            {sectionLabel}
          </p>
        )}
        {headline && (
          <h2 className="text-[length:var(--text-3xl)] font-bold mb-12 scroll-reveal">{headline}</h2>
        )}
        {Array.isArray(members) && members.length > 0 && (
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 scroll-stagger list-none p-0">
            {members.map((member, i) => (
              <li key={i} className="flex flex-col gap-4">
                {member.photo && typeof member.photo === 'object' && (
                  <div className="relative aspect-square overflow-hidden">
                    <Media
                      resource={member.photo}
                      imgClassName="grayscale aspect-square object-cover w-full"
                    />
                  </div>
                )}
                <div>
                  <h3 className="font-bold text-lg">{member.name}</h3>
                  <p className="text-bpl-mint text-sm font-medium">{member.role}</p>
                  {member.bio && (
                    <p className="text-gray-600 text-sm mt-2 no-measure">{member.bio}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
