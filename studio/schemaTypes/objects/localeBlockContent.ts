import {defineArrayMember, defineField, defineType} from 'sanity'

const richTextFields = [
  defineArrayMember({
    type: 'block',
    styles: [
      {title: 'Normal', value: 'normal'},
      {title: 'Heading', value: 'h3'},
      {title: 'Sub-heading', value: 'h4'},
      {title: 'Quote', value: 'blockquote'},
    ],
    lists: [
      {title: 'Bullet list', value: 'bullet'},
      {title: 'Numbered list', value: 'number'},
    ],
    marks: {
      decorators: [
        {title: 'Bold', value: 'strong'},
        {title: 'Italic', value: 'em'},
      ],
      annotations: [
        {
          name: 'link',
          type: 'object',
          title: 'Link',
          fields: [
            defineField({
              name: 'href',
              title: 'URL',
              type: 'url',
              validation: (Rule) =>
                Rule.uri({scheme: ['http', 'https', 'mailto', 'tel']}),
            }),
          ],
        },
      ],
    },
  }),
]

export default defineType({
  name: 'localeBlockContent',
  title: 'Rich Text (English / Amharic)',
  type: 'object',
  fields: [
    defineField({
      name: 'en',
      title: 'English',
      type: 'array',
      of: richTextFields,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'am',
      title: 'Amharic',
      type: 'array',
      of: richTextFields,
    }),
  ],
})