import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'policyCard',
  title: 'Policy',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'localeString',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      description:
        'Used in the page URL, e.g. /privacy-policy. Click "Generate" to create it from the English title.',
      type: 'slug',
      options: {source: 'title.en', maxLength: 96},
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'effectiveDate',
      title: 'Effective Date',
      type: 'date',
    }),
    defineField({
      name: 'body',
      title: 'Content',
      type: 'localeBlockContent',
      validation: (Rule) => Rule.required(),
    }),
   
  ],
  preview: {
    select: {
      title: 'title.en',
      date: 'effectiveDate',
    },
    prepare({title, date}) {
      return {
        title,
        subtitle: date ? `Effective ${date}` : undefined,
      }
    },
  },
})
