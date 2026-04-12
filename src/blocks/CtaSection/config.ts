import type { Block } from 'payload'
import { link } from '../../fields/link'

export const CtaSection: Block = {
  slug: 'ctaSection',
  interfaceName: 'CtaSectionBlock',
  fields: [
    {
      name: 'eyebrow',
      type: 'text',
    },
    {
      name: 'headline',
      type: 'text',
      required: true,
    },
    {
      name: 'subtext',
      type: 'textarea',
    },
    link({ appearances: ['default', 'outline'] }),
    {
      name: 'background',
      type: 'select',
      defaultValue: 'darkGreen',
      options: [
        { label: 'Cream', value: 'cream' },
        { label: 'Mint', value: 'mint' },
        { label: 'Dark Green', value: 'darkGreen' },
      ],
    },
  ],
  labels: {
    plural: 'CTA Sections',
    singular: 'CTA Section',
  },
}
