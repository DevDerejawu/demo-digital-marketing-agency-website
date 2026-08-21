import {defineField, defineType} from 'sanity'

// Every schema type a CTA button is allowed to link to internally.
// Includes the Unified Section Documents and the 2 remaining
// standalone content pages (About, Contact).
const INTERNAL_LINK_TARGETS = [
  {type: 'servicesSection'},
  {type: 'featuresSection'},
  {type: 'pricingSection'},
  {type: 'portfolioSection'},
  {type: 'testimonialsSection'},
  {type: 'teamSection'},
  {type: 'faqSection'},
  {type: 'blogSection'},
  {type: 'policySection'},
  {type: 'leadForm'},
  {type: 'about'},
  {type: 'contact'},
]

export default defineType({
  name: 'ctaLink',
  title: 'Button',
  type: 'object',
  fields: [
    defineField({
      name: 'label',
      title: 'Button Label',
      type: 'localeString',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'bgVariant',
      title: 'Button Color',
      description: 'The background color style of the button.',
      type: 'string',
      options: {
        list: [
          {title: 'Primary Blue', value: 'primary'},
          {title: 'Black', value: 'black'},
          {title: 'White', value: 'white'},
          {title: 'Danger Red', value: 'danger'},
        ],
        layout: 'radio',
      },
      initialValue: 'primary',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'linkType',
      title: 'Link Type',
      type: 'string',
      options: {
        list: [
          {title: 'Section on this website', value: 'internal'},
          {title: 'External link', value: 'external'},
        ],
        layout: 'radio',
      },
      initialValue: 'internal',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'internalTarget',
      title: 'Target Section / Page',
      description:
        'The frontend automatically links to an anchor (e.g. /#services) or a standalone page (e.g. /services) depending on how that section is configured.',
      type: 'reference',
      to: INTERNAL_LINK_TARGETS,
      hidden: ({parent}) => parent?.linkType !== 'internal',
      validation: (Rule) =>
        Rule.custom((value, context: any) => {
          if (context.parent?.linkType === 'internal' && !value) {
            return 'Please select a target section or page'
          }
          return true
        }),
    }),
    defineField({
      name: 'externalUrl',
      title: 'External URL',
      type: 'url',
      hidden: ({parent}) => parent?.linkType !== 'external',
      validation: (Rule) =>
        Rule.custom((value, context: any) => {
          if (context.parent?.linkType === 'external' && !value) {
            return 'Please enter a URL'
          }
          return true
        }).uri({scheme: ['http', 'https']}),
    }),
  ],
  preview: {
    select: {
      title: 'label.en',
      variant: 'bgVariant',
      externalUrl: 'externalUrl',
      internalTitle: 'internalTarget.sectionTitle.en',
    },
    prepare({title, variant, externalUrl, internalTitle}) {
      return {
        title: title || 'Button',
        subtitle: [variant, internalTitle || externalUrl].filter(Boolean).join(' · '),
      }
    },
  },
})