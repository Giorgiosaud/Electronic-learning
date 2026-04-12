import type { Block } from 'payload'
import { link } from '../../fields/link'

export const ServicePillars: Block = {
  slug: 'servicePillars',
  interfaceName: 'ServicePillarsBlock',
  fields: [
    {
      name: 'sectionLabel',
      type: 'text',
    },
    {
      name: 'headline',
      type: 'text',
      required: true,
    },
    {
      name: 'pillars',
      type: 'array',
      fields: [
        {
          name: 'icon',
          type: 'text',
        },
        {
          name: 'title',
          type: 'text',
          required: true,
        },
        {
          name: 'description',
          type: 'textarea',
        },
        link({ appearances: false }),
      ],
    },
  ],
  labels: {
    plural: 'Service Pillars',
    singular: 'Service Pillars',
  },
}
