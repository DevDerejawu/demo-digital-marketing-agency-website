import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'serviceCard',
  title: 'Service',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'localeString',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'icon',
      title: 'Icon',
      type: 'string',
      description: 'Choose the icon that best represents this service.',
      options: {
        list: [
          {title: 'Share (Social Media)', value: 'share-2'},
          {title: 'Search (SEO)', value: 'search'},
          {title: 'Layout (Web Design)', value: 'layout'},
          {title: 'Target (Ads)', value: 'target'},
          {title: 'Pen Tool (Branding)', value: 'pen-tool'},
          {title: 'Camera (Photography/Video)', value: 'camera'},
          {title: 'Compass (Strategy)', value: 'compass'},
          {title: 'Code', value: 'code'},
          {title: 'Megaphone', value: 'megaphone'},
          {title: 'Palette', value: 'palette'},
          {title: 'Chart', value: 'chart'},
          {title: 'Globe', value: 'globe'},
          {title: 'Users', value: 'users'},
          {title: 'Briefcase', value: 'briefcase'},
        ],
      },
    }),
    defineField({
      name: 'shortDescription',
      title: 'Short Description',
      type: 'localeText',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'imageWithFallback',
    }),
    defineField({
      name: 'isFeatured',
      title: 'Feature this service on the homepage',
      type: 'boolean',
      initialValue: false,
    }),
  ],
  preview: {
    select: {
      title: 'title.en',
      media: 'image',
      featured: 'isFeatured',
    },
    prepare({title, media, featured}) {
      return {
        title,
        subtitle: featured ? 'Featured' : undefined,
        media,
      }
    },
  },
})