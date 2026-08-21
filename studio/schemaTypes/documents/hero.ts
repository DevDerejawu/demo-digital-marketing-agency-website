import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'hero',
  title: 'Homepage Hero',
  type: 'document',
  icon: () => '🏠',
  description: 'The main banner section at the top of the homepage.',
  fields: [
    defineField({
      name: 'headline',
      title: 'Headline',
      type: 'localeString',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'subheadline',
      title: 'Subheadline',
      type: 'localeText',
    }),
    defineField({
      name: 'backgroundImage',
      title: 'Background Image',
      type: 'imageWithFallback',
    }),
    defineField({
      name: 'primaryCta',
      title: 'Primary Button',
      type: 'ctaLink',
    }),
    defineField({
      name: 'secondaryCta',
      title: 'Secondary Button',
      type: 'ctaLink',
    }),
    defineField({
      name: 'trustBadges',
      title: 'Trust Badges',
      description: 'Short stats shown near the hero, e.g. "85+ Businesses Served".',
      type: 'array',
      of: [{type: 'statItem'}],
      validation: (Rule) => Rule.max(4),
    })
  ],
  preview: {
    select: {
      title: 'headline.en',
      media: 'backgroundImage',
    },
    prepare({title, media}) {
      return {
        title: title || 'Homepage Hero',
        media,
      }
    },
  },
})