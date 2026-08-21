import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'portfolioCard',
  title: 'Portfolio Project',
  type: 'object',
  fields: [
    defineField({
      name: 'clientName',
      title: 'Client Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'industry',
      title: 'Industry',
      description: 'e.g. Hospitality, Healthcare, Education, Retail, NGO, Restaurant/Cafe',
      type: 'string',
    }),
    defineField({
      name: 'location',
      title: 'Location',
      description: 'e.g. Addis Ababa, Hawassa',
      type: 'string',
    }),
    defineField({
      name: 'year',
      title: 'Year',
      type: 'number',
      validation: (Rule) => Rule.min(2000).max(new Date().getFullYear() + 1),
    }),
    defineField({
      name: 'services',
      title: 'Services Used',
      description: 'Type the service name(s) used on this project, e.g. "SEO", "Paid Advertising".',
      type: 'array',
      of: [{type: 'string'}],
    }),
    // ✅ NEW: Single image with fallback
    defineField({
      name: 'image',
      title: 'Project Image',
      type: 'imageWithFallback',
      description: 'Upload an image or provide an external URL',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'isFeatured',
      title: 'Feature this project on the homepage',
      type: 'boolean',
      initialValue: false,
    }),
  ],
  preview: {
    select: {
      title: 'clientName',
      subtitle: 'location',
      media: 'image.image',
      featured: 'isFeatured',
    },
    prepare({title, subtitle, media, featured}) {
      return {
        title,
        subtitle: featured ? `${subtitle} · Featured` : subtitle,
        media,
      }
    },
  },
})