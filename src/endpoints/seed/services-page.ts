import type { RequiredDataFromCollectionSlug } from 'payload'

export const services: () => RequiredDataFromCollectionSlug<'pages'> = () => {
  return {
    slug: 'services',
    _status: 'published',
    hero: {
      type: 'consultingHero',
      heroVariant: 'compact',
      eyebrow: 'What We Offer',
      headline: 'Services Built for Ambitious Companies',
      subheadline:
        'From strategic advisory to hands-on execution, we provide the support your business needs at every stage.',
    },
    layout: [
      {
        blockName: 'Service Pillars',
        blockType: 'servicePillars',
        sectionLabel: 'Core Services',
        headline: 'How We Help You Grow',
        pillars: [
          {
            icon: '⚡',
            title: 'Growth Strategy',
            description:
              'Market sizing, competitive intelligence, channel strategy, and OKR frameworks to keep your team aligned and moving.',
            link: { type: 'custom', label: 'Learn more', url: '/contact', appearance: 'default' },
          },
          {
            icon: '🔧',
            title: 'Operations',
            description:
              'SOPs, hiring pipelines, vendor management, and the operational infrastructure to sustain rapid growth.',
            link: { type: 'custom', label: 'Learn more', url: '/contact', appearance: 'default' },
          },
          {
            icon: '💻',
            title: 'Digital Transformation',
            description:
              'Technology audits, platform selection, and implementation support to modernize your business operations.',
            link: { type: 'custom', label: 'Learn more', url: '/contact', appearance: 'default' },
          },
          {
            icon: '📊',
            title: 'Financial Advisory',
            description:
              'Unit economics, cash flow modeling, fundraising prep, and financial reporting for investor-ready businesses.',
            link: { type: 'custom', label: 'Learn more', url: '/contact', appearance: 'default' },
          },
        ],
      },
      {
        blockName: 'Process Steps',
        blockType: 'processSteps',
        sectionLabel: 'Our Approach',
        headline: 'How an Engagement Works',
        steps: [
          {
            title: 'Intake Call',
            description:
              'A focused 60-minute session to understand your situation, challenges, and what success looks like.',
          },
          {
            title: 'Diagnostic',
            description:
              'We review your data, financials, and operations to identify the highest-leverage opportunities.',
          },
          {
            title: 'Roadmap',
            description:
              'A prioritized 90-day plan with clear owners, milestones, and success metrics.',
          },
          {
            title: 'Partnership',
            description:
              'Ongoing embedded support — weekly cadence, Slack access, and quarterly strategy reviews.',
          },
        ],
      },
      {
        blockName: 'CTA Section',
        blockType: 'ctaSection',
        background: 'darkGreen',
        eyebrow: 'Next Step',
        headline: 'Ready to Get Started?',
        subtext: 'Book a free 30-minute discovery call to see if we\'re the right fit for your business.',
        link: {
          type: 'custom',
          appearance: 'default',
          label: 'Book a Discovery Call',
          url: '/contact',
        },
      },
    ],
    meta: {
      description:
        'BePartnerLabs services: growth strategy, operations, digital transformation, and financial advisory for ambitious companies.',
      title: 'Services — BePartnerLabs',
    },
    title: 'Services',
  }
}
