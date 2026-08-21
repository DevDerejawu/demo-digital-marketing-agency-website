import {defineField, defineType} from 'sanity'
export default defineType({
  name: 'blogPostCard',
  title: 'Blog Post',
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
      description: 'Used in the post URL, e.g. /blog/your-slug. Click "Generate" to create it from the English title.',
      type: 'slug',
      options: {source: 'title.en', maxLength: 96},
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'excerpt',
      title: 'Excerpt',
      description: 'A short summary shown on the blog listing page and in social previews.',
      type: 'localeText',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover Image',
      type: 'imageWithFallback',
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'localeBlockContent',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'author',
      title: 'Author',
      type: 'object',
      fields: [
        defineField({
          name: 'name',
          title: 'Name',
          type: 'string',
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: 'photo',
          title: 'Photo',
          type: 'imageWithFallback',
        }),
      ],
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published Date',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'categories',
      title: 'Categories / Tags',
      description: 'e.g. SEO, Social Media, Case Study',
      type: 'array',
      of: [{type: 'string'}],
    }),
    defineField({
      name: 'isFeatured',
      title: 'Feature this post on the blog listing',
      type: 'boolean',
      initialValue: false,
    }),
  ],
  preview: {
    select: {
      title: 'title.en',
      media: 'coverImage',
      date: 'publishedAt',
      featured: 'isFeatured',
    },
    prepare({title, media, date, featured}) {
      const formattedDate = date ? new Date(date).toLocaleDateString() : ''
      return {
        title,
        subtitle: `${formattedDate}${featured ? ' · Featured' : ''}`,
        media,
      }
    },
  },
})