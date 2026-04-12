import React from 'react'

import type { TeamGridBlock as TeamGridBlockProps } from '@/payload-types'

import { Media } from '@/components/common/Media'

export const TeamGridBlock: React.FC<TeamGridBlockProps> = ({ headline, members, sectionLabel }) => {
  return (
    <section className="bg-bpl-cream py-20">
      <div className="container">
        {sectionLabel && (
          <p className="text-bpl-mint text-sm font-semibold uppercase tracking-widest mb-4">
            {sectionLabel}
          </p>
        )}
        {headline && (
          <h2 className="text-[length:var(--text-3xl)] font-bold mb-12">{headline}</h2>
        )}
        {Array.isArray(members) && members.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {members.map((member, i) => (
              <div key={i} className="flex flex-col gap-4">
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
                    <p className="text-gray-600 text-sm mt-2">{member.bio}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
