import {defineField, defineType} from 'sanity'
import { sectionMetaFields } from '../objects/sectionMetaFields'
export default defineType({
  name: 'leadForm',
  title: 'Lead Form',
  type: 'document',
  icon: () => '📋',
  description: 'Configure the fields shown on your lead capture / contact form.',
   groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'seo', title: 'SEO'},
  ],
  
  fields: [
    ...sectionMetaFields().map((field) => ({...field, group: 'content'})),
    defineField({
      name: 'formTitle',
      title: 'Form Title',
      description: 'Optional heading shown above the form.',
      type: 'localeString',
    }),
    defineField({
      name: 'formSubtitle',
      title: 'Form Subtitle',
      type: 'localeText',
      group: 'content',
    }),
    defineField({
      name: 'fields',
      title: 'Form Fields',
      description: 'Add, remove, or reorder the fields shown on the form. Drag to reorder.',
      type: 'array',
      group: 'content',
      of: [{type: 'formField'}],
      validation: (Rule) =>
        Rule.required()
          .min(1)
          .custom((fields: any[] | undefined) => {
            if (!fields) return true
            const names = fields.map((f) => f.fieldName).filter(Boolean)
            const duplicates = names.filter((name, i) => names.indexOf(name) !== i)
            if (duplicates.length > 0) {
              return `Duplicate field name(s) found: ${[...new Set(duplicates)].join(', ')}. Each field name must be unique.`
            }
            return true
          }),
    }),
    defineField({
      name: 'submitButtonLabel',
      title: 'Submit Button Label',
      type: 'localeString',
      group: 'content',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'successMessage',
      title: 'Success Message',
      description: 'Shown after a visitor successfully submits the form.',
      type: 'localeText',
      group: 'content',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'errorMessage',
      title: 'Error Message',
      description: 'Shown if the form fails to submit.',
      type: 'localeText',
      group: 'content',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      description: 'Only used when Display Mode is set to Standalone Sub-Page.',
      type: 'seo',
      group: 'seo',
      hidden: ({ document }) =>
    document?.displayMode !== 'subpage'
    }),
  ],
 preview: {
  select: {
    title: 'sectionTitle.en',
    formTitle: 'formTitle.en',
    displayMode: 'displayMode',
    enabled: 'enabled',
  },

  prepare({title, formTitle, displayMode, enabled}) {
    return {
      title: title || 'Lead Form',
      subtitle: [
        enabled ? 'Enabled' : 'Disabled',
        displayMode,
        formTitle,
      ]
        .filter(Boolean)
        .join(' · '),
    }
  },
},
})