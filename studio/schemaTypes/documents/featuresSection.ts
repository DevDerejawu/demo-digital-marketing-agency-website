import {defineField, defineType} from 'sanity'
import {sectionMetaFields} from '../objects/sectionMetaFields'
export default defineType({
  name: 'featuresSection',
  title: 'Features Section',
  type: 'document',
  icon: () => '⭐',
  description: '"Why Choose Us" points shown on the homepage.',
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    ...sectionMetaFields().map((field) => ({...field, group: 'content'})),
    defineField({
      name: 'cards',
      title: 'Features',
      type: 'array',
      group: 'content',
      of: [{type: 'featureCard'}],
      validation: (Rule) => Rule.min(1),
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      description: 'Only used when Display Mode is set to Standalone Sub-Page.',
      type: 'seo',
      group: 'seo',
      hidden: ({ document }) =>
    document?.displayMode !== 'subpage'
    }),
  ],
  preview: {
    select: {
      title: 'sectionTitle.en',
      cardCount: 'cards.length',
      enabled: 'enabled',
    },
    prepare({title, cardCount, enabled}) {
      return {
        title: title || 'Features Section',
        subtitle: `${cardCount ?? 0} feature(s)${enabled ? '' : ' · Hidden'}`,
      }
    },
  },
})