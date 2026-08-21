import {defineField, defineType} from 'sanity'
import {sectionMetaFields} from '../objects/sectionMetaFields'
export default defineType({
  name: 'blogSection',
  title: 'Blog Section',
  type: 'document',
  icon: () => '📰',
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    ...sectionMetaFields().map((field) => ({...field, group: 'content'})),
    defineField({
      name: 'postsPerPage',
      title: 'Posts Per Page',
      type: 'number',
      initialValue: 9,
      group: 'content',
      validation: (Rule) => Rule.min(1).max(50),
    }),
    defineField({
      name: 'cards',
      title: 'Blog Posts',
      type: 'array',
      group: 'content',
      of: [{type: 'blogPostCard'}],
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
        title: title || 'Blog Section',
        subtitle: `${cardCount ?? 0} post(s)${enabled ? '' : ' · Hidden'}`,
      }
    },
  },
})