import type { Block } from 'payload'

export const StatsBanner: Block = {
  slug: 'statsBanner',
  interfaceName: 'StatsBannerBlock',
  fields: [
    {
      name: 'stats',
      type: 'array',
      required: true,
      fields: [
        {
          name: 'value',
          type: 'text',
          required: true,
        },
        {
          name: 'label',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'background',
      type: 'select',
      defaultValue: 'mint',
      options: [
        { label: 'Mint', value: 'mint' },
        { label: 'Dark Green', value: 'darkGreen' },
      ],
    },
  ],
  labels: {
    plural: 'Stats Banners',
    singular: 'Stats Banner',
  },
}
