import type { RequiredDataFromCollectionSlug } from 'payload'

export const home: () => RequiredDataFromCollectionSlug<'pages'> = () => {
  return {
    slug: 'home',
    _status: 'published',
    hero: {
      type: 'consultingHero',
      heroVariant: 'full',
      eyebrow: 'Strategic Business Partnerships',
      headline: 'We Help Great Businesses Grow',
      subheadline:
        'BePartnerLabs pairs experienced operators with ambitious companies to drive sustainable growth through strategy, technology, and execution.',
      links: [
        {
          link: {
            type: 'custom',
            appearance: 'default',
            label: 'Our Services',
            url: '/services',
          },
        },
        {
          link: {
            type: 'custom',
            appearance: 'outline',
            label: 'Get in Touch',
            url: '/contact',
          },
        },
      ],
    },
    layout: [
      {
        blockName: 'Stats Banner',
        blockType: 'statsBanner',
        background: 'mint',
        stats: [
          { value: '50+', label: 'Clients Served' },
          { value: '12', label: 'Years Experience' },
          { value: '95%', label: 'Retention Rate' },
          { value: '$2B+', label: 'Value Created' },
        ],
      },
      {
        blockName: 'Service Pillars',
        blockType: 'servicePillars',
        sectionLabel: 'What We Do',
        headline: 'End-to-End Partnership Services',
        pillars: [
          {
            icon: '⚡',
            title: 'Growth Strategy',
            description:
              'Market analysis, competitive positioning, and go-to-market planning tailored to your business stage.',
            link: {
              type: 'custom',
              label: 'Learn more',
              url: '/services',
              appearance: 'default',
            },
          },
          {
            icon: '🔧',
            title: 'Operations',
            description:
              'Process design, team scaling, and systems implementation to make your operations run at full capacity.',
            link: {
              type: 'custom',
              label: 'Learn more',
              url: '/services',
              appearance: 'default',
            },
          },
          {
            icon: '💻',
            title: 'Technology',
            description:
              'Digital transformation, product development, and technology roadmaps aligned with business outcomes.',
            link: {
              type: 'custom',
              label: 'Learn more',
              url: '/services',
              appearance: 'default',
            },
          },
          {
            icon: '🤝',
            title: 'Partnership',
            description:
              'Long-term embedded partnerships where we become a functional part of your leadership team.',
            link: {
              type: 'custom',
              label: 'Learn more',
              url: '/services',
              appearance: 'default',
            },
          },
        ],
      },
      {
        blockName: 'Process Steps',
        blockType: 'processSteps',
        sectionLabel: 'How We Work',
        headline: 'A Simple, Effective Process',
        steps: [
          {
            title: 'Discovery',
            description:
              'We spend time understanding your business, goals, and constraints before making any recommendations.',
          },
          {
            title: 'Strategy',
            description:
              'Together we build a tailored roadmap with clear milestones and measurable outcomes.',
          },
          {
            title: 'Execution',
            description:
              'We embed with your team to implement, iterate, and adapt — not just advise from the sidelines.',
          },
          {
            title: 'Scale',
            description:
              'As results compound, we build the systems and capabilities you need to grow without us.',
          },
        ],
      },
      {
        blockName: 'Team Grid',
        blockType: 'teamGrid',
        sectionLabel: 'Our Team',
        headline: 'Experienced Operators, Real Builders',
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
        blockName: 'CTA Section',
        blockType: 'ctaSection',
        background: 'darkGreen',
        eyebrow: 'Ready to grow?',
        headline: 'Let\'s Build Something Together',
        subtext:
          'Whether you need a short-term strategic engagement or a long-term embedded partner, we\'re ready to help.',
        link: {
          type: 'custom',
          appearance: 'default',
          label: 'Start the Conversation',
          url: '/contact',
        },
      },
    ],
    meta: {
      description:
        'BePartnerLabs pairs experienced operators with ambitious companies to drive sustainable growth.',
      title: 'BePartnerLabs — Strategic Business Partnerships',
    },
    title: 'Home',
  }
}
