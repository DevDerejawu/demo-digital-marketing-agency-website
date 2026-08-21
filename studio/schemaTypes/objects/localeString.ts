import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'localeString',
  title: 'Text (English / Amharic)',
  type: 'object',
  fields: [
    defineField({
      name: 'en',
      title: 'English',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'am',
      title: 'Amharic',
      type: 'string',
    }),
  ],
  preview: {
    select: {
      title: 'en',
    },
  },
})