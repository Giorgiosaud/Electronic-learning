import type { Field } from 'payload'

import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

import { linkGroup } from '@/fields/linkGroup'

export const hero: Field = {
  name: 'hero',
  type: 'group',
  fields: [
    {
      name: 'type',
      type: 'select',
      defaultValue: 'lowImpact',
      label: 'Type',
      options: [
        {
          label: 'None',
          value: 'none',
        },
        {
          label: 'High Impact',
          value: 'highImpact',
        },
        {
          label: 'Medium Impact',
          value: 'mediumImpact',
        },
        {
          label: 'Low Impact',
          value: 'lowImpact',
        },
        {
          label: 'Consulting Hero',
          value: 'consultingHero',
        },
      ],
      required: true,
    },
    {
      name: 'richText',
      type: 'richText',
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [
            ...rootFeatures,
            HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4'] }),
            FixedToolbarFeature(),
            InlineToolbarFeature(),
          ]
        },
      }),
      label: false,
    },
    linkGroup({
      overrides: {
        maxRows: 2,
      },
    }),
    {
      name: 'media',
      type: 'upload',
      admin: {
        condition: (_, { type } = {}) => ['highImpact', 'mediumImpact', 'consultingHero'].includes(type),
      },
      relationTo: 'media',
      required: false,
    },
    {
      name: 'heroVariant',
      type: 'select',
      defaultValue: 'full',
      options: [
        { label: 'Full (homepage)', value: 'full' },
        { label: 'Compact (inner pages)', value: 'compact' },
      ],
      admin: { condition: (_, { type } = {}) => type === 'consultingHero' },
    },
    { name: 'eyebrow', type: 'text', admin: { condition: (_, { type } = {}) => type === 'consultingHero' } },
    { name: 'headline', type: 'text', admin: { condition: (_, { type } = {}) => type === 'consultingHero' } },
    { name: 'subheadline', type: 'text', admin: { condition: (_, { type } = {}) => type === 'consultingHero' } },
  ],
  label: false,
}
