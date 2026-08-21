import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'localeText',
  title: 'Paragraph (English / Amharic)',
  type: 'object',
  fields: [
    defineField({
      name: 'en',
      title: 'English',
      type: 'text',
      rows: 4,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'am',
      title: 'Amharic',
      type: 'text',
      rows: 4,
    }),
  ],
  preview: {
    select: {
      title: 'en',
    },
  },
})