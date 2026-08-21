import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'teamCard',
  title: 'Team Member',
  type: 'object',
  fields: [
    defineField({
      name: 'fullName',
      title: 'Full Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'role',
      title: 'Role / Title',
      type: 'localeString',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'bio',
      title: 'Short Bio',
      type: 'localeText',
    }),
    defineField({
      name: 'photo',
      title: 'Photo',
      type: 'imageWithFallback',
    }),
    defineField({
      name: 'socialLinks',
      title: 'Social Links',
      description: 'Optional — e.g. LinkedIn, Instagram.',
      type: 'array',
      of: [{type: 'socialLink'}],
    }),
  ],
  preview: {
    select: {
      title: 'fullName',
      subtitle: 'role.en',
      media: 'photo',
    },
  },
})