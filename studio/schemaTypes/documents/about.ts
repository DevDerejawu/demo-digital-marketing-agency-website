import {defineField, defineType} from 'sanity'
import { sectionMetaFields } from '../objects/sectionMetaFields'  // ADD THIS

export default defineType({
  name: 'about',
  title: 'About Page',
  type: 'document',
  icon: () => '📖',
  groups: [  // ADD THIS
    {name: 'content', title: 'Content', default: true},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    ...sectionMetaFields().map((field) => ({...field, group: 'content'})),
    defineField({
      name: 'mission',
      title: 'Mission',
      type: 'localeText',
      group: 'content',
    }),
    defineField({
      name: 'vision',
      title: 'Vision',
      type: 'localeText',
      group: 'content',
    }),
    defineField({
      name: 'values',
      title: 'Core Values',
      type: 'array',
      group: 'content',
      of: [
        {
          type: 'object',
          name: 'valueItem',
          title: 'Value',
          fields: [
            defineField({
              name: 'title',
              title: 'Title',
              type: 'localeString',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'description',
              title: 'Description',
              type: 'localeText',
            }),
          ],
          preview: {
            select: {title: 'title.en'},
          },
        },
      ],
    }),
    defineField({
      name: 'stats',
      title: 'Stats',
      description: 'e.g. "6+ Years in Business", "85+ Businesses Served"',
      type: 'array',
      of: [{type: 'statItem'}],
      group: 'content',
      validation: (Rule) => Rule.max(6),
    }),
    defineField({
      name: 'image',
      title: 'Photo',
      description: 'e.g. a team or office photo.',
      type: 'imageWithFallback',
      group: 'content',
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'seo',
      group: 'seo',
      hidden: ({ document }) =>
    document?.displayMode !== 'subpage'
    }),
  ],
  preview: {
    prepare() {
      return {
        title: 'About Page',
      }
    },
  },
})