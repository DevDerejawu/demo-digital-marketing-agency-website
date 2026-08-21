import {defineField, defineType} from 'sanity'
import {sectionMetaFields} from '../objects/sectionMetaFields'

export default defineType({
  name: 'policySection',
  title: 'Policy Section',
  type: 'document',
  icon: () => '📄',
  description: 'Legal and informational pages such as Privacy Policy, Terms of Service, or Refund Policy.',
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    ...sectionMetaFields().map((field) => ({...field, group: 'content'})),
    defineField({
      name: 'cards',
      title: 'Policies',
      type: 'array',
      group: 'content',
      of: [{type: 'policyCard'}],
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
        title: title || 'Policy Section',
        subtitle: `${cardCount ?? 0} polic(ies)${enabled ? '' : ' · Hidden'}`,
      }
    },
  },
})