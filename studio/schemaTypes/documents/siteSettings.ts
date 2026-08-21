import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  icon: () => '⚙️',
  groups: [
    { name: 'identity', title: 'Identity', default: true },
    { name: 'contact', title: 'Contact Info' },
    { name: 'social', title: 'Social & Messaging' },
    { name: 'legal', title: 'Legal & Trust' },
    { name: 'seo', title: 'SEO Defaults' },
  ],
  fields: [
    // Identity
    defineField({
      name: 'agencyName',
      title: 'Agency / Business Name',
      type: 'string',
      group: 'identity',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'legalName',
      title: 'Legal / Registered Name',
      type: 'string',
      description: 'e.g. Zemen Digital Solutions PLC. Used in copyright text and legal documents.',
      group: 'identity',
    }),
    defineField({
      name: 'tagline',
      title: 'Tagline',
      type: 'localeString',
      group: 'identity',
    }),
    defineField({
      name: 'foundedYear',
      title: 'Founded Year',
      type: 'number',
      group: 'identity',
      validation: (Rule) => Rule.min(1900).max(new Date().getFullYear()),
    }),
    defineField({
      name: 'logo',
      title: 'Logo',
      type: 'imageWithFallback',
      group: 'identity',
    }),
    defineField({
      name: 'areasServed',
      title: 'Areas / Cities Served',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'e.g. Addis Ababa, Bahir Dar, Hawassa',
      group: 'identity',
    }),

    // Contact
    defineField({
      name: 'phoneNumbers',
      title: 'Phone Numbers',
      type: 'array',
      of: [{ type: 'string' }],
      group: 'contact',
      validation: (Rule) => Rule.min(1),
    }),
    defineField({
      name: 'emailAddresses',
      title: 'Email Addresses',
      type: 'array',
      of: [{ type: 'string', validation: (Rule) => Rule.email() }],
      group: 'contact',
    }),
    defineField({
      name: 'address',
      title: 'Office Address',
      type: 'localeText',
      group: 'contact',
    }),
    defineField({
      name: 'city',
      title: 'City',
      type: 'string',
      group: 'contact',
    }),
    defineField({
      name: 'businessHours',
      title: 'Business Hours',
      type: 'localeText',
      group: 'contact',
    }),
    defineField({
      name: 'mapLocation',
      title: 'Map Location',
      type: 'googleMap',
      description: 'Used to show the office on a map. Optional.',
      group: 'contact',
    }),
    defineField({
      name: 'enableChat',
      title: 'Enable AI Chat Support',
      description: 'Show a floating chat icon on all pages for AI-powered customer support.',
      type: 'boolean',
      group: 'social',
      initialValue: false,
    }),

    // Social
    defineField({
      name: 'socialLinks',
      title: 'Social & Messaging Links',
      type: 'array',
      of: [{ type: 'socialLink' }],
      group: 'social',
    }),

    // Legal & Trust
    defineField({
      name: 'tinNumber',
      title: 'TIN Number',
      type: 'string',
      group: 'legal',
    }),
    defineField({
      name: 'businessLicenseNumber',
      title: 'Business License Number',
      type: 'string',
      group: 'legal',
    }),
    defineField({
      name: 'licensedBy',
      title: 'Licensed By',
      type: 'localeString',
      description: 'e.g. the issuing government body',
      group: 'legal',
    }),

    // SEO

    defineField({
      name: 'seo',
      title: 'SEO',
      description: 'Global SEO settings for this site. it will be used for other pages if they don\'t have their own',
      type: 'seo',
      group: 'seo',
    }),
  ],
  preview: {
    select: {
      title: 'agencyName',
      media: 'logo',
    },
    prepare({ title, media }) {
      return {
        title: title || 'Site Settings',
        media,
      }
    },
  },
})