import type { RequiredDataFromCollectionSlug } from 'payload'

export const about: () => RequiredDataFromCollectionSlug<'pages'> = () => {
  return {
    slug: 'about',
    _status: 'published',
    hero: {
      type: 'consultingHero',
      heroVariant: 'compact',
      eyebrow: 'About Us',
      headline: 'Operators First, Advisors Second',
      subheadline:
        'We are a team of founders, executives, and builders who have been in the trenches. We partner with companies the same way we would run them.',
    },
    layout: [
      {
        blockName: 'Team Grid',
        blockType: 'teamGrid',
        sectionLabel: 'The Team',
        headline: 'Meet the People Behind BePartnerLabs',
        members: [
          {
            name: 'Giorgio Saud',
            role: 'Founder & Lead Partner',
            bio: 'Serial entrepreneur with 15+ years building and scaling technology businesses across Latin America and Europe.',
          },
          {
            name: 'Ana Reyes',
            role: 'Strategy Partner',
            bio: 'Former McKinsey consultant turned operator. Specializes in market entry and growth strategy for mid-market companies.',
          },
          {
            name: 'Marcos Oliveira',
            role: 'Technology Partner',
            bio: 'CTO background across three venture-backed startups. Expert in building engineering teams and technical architecture.',
          },
        ],
      },
      {
        blockName: 'Stats Banner',
        blockType: 'statsBanner',
        background: 'darkGreen',
        stats: [
          { value: '50+', label: 'Clients Served' },
          { value: '12', label: 'Years Experience' },
          { value: '95%', label: 'Retention Rate' },
          { value: '$2B+', label: 'Value Created' },
        ],
      },
      {
        blockName: 'CTA Section',
        blockType: 'ctaSection',
        background: 'mint',
        eyebrow: 'Work with us',
        headline: 'Join Our Client Portfolio',
        subtext:
          'We work with a select number of companies at a time to ensure deep engagement and real results.',
        link: {
          type: 'custom',
          appearance: 'default',
          label: 'Apply to Work With Us',
          url: '/contact',
        },
      },
    ],
    meta: {
      description:
        'BePartnerLabs is a team of operators and builders who partner with ambitious companies to drive sustainable growth.',
      title: 'About — BePartnerLabs',
    },
    title: 'About',
  }
}
