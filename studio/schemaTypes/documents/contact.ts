import {defineField, defineType} from 'sanity'
import { sectionMetaFields } from '../objects/sectionMetaFields'  // ADD THIS

export default defineType({
  name: 'contact',
  title: 'Contact Page',
  type: 'document',
  icon: () => '✉️',
  description: 'Page-specific text for the Contact page. Phone, email, address, and social links are managed in Site Settings.',
  groups: [  // ADD THIS
    {name: 'content', title: 'Content', default: true},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    // REPLACE the old sectionTitle and sectionSubtitle with this:
    ...sectionMetaFields().map((field) => ({...field, group: 'content'})),
    
    
    // NEW: Contact form fields (separate from Lead Form)
    defineField({
  name: 'fields',
  title: 'Contact Form Fields',
  description:
    'Configure the fields for the contact page form. Different from the Lead Form.',
  type: 'array',
  group: 'content',
  of: [{type: 'formField'}],
  validation: (Rule) =>
    Rule.custom((value, context) => {
      const {formSuccessMessage, formErrorMessage, submitButtonLabel} =
        context.parent as {
          formSuccessMessage?: unknown
          formErrorMessage?: unknown
          submitButtonLabel?: unknown
        }

      const anyFieldProvided =
        value?.length ||
        formSuccessMessage ||
        formErrorMessage ||
        submitButtonLabel

      if (anyFieldProvided && !value?.length) {
        return 'Contact form fields are required when the contact form is configured.'
      }

      return true
    }),
}),

defineField({
  name: 'formSuccessMessage',
  title: 'Form Success Message',
  description:
    'Shown after a visitor successfully submits the contact form.',
  type: 'localeText',
  group: 'content',
  validation: (Rule) =>
    Rule.custom((value, context) => {
      const {fields, formErrorMessage, submitButtonLabel} =
        context.parent as {
          fields?: unknown[]
          formErrorMessage?: unknown
          submitButtonLabel?: unknown
        }

      const anyFieldProvided =
        fields?.length ||
        value ||
        formErrorMessage ||
        submitButtonLabel

      if (anyFieldProvided && !value) {
        return 'Success message is required when the contact form is configured.'
      }

      return true
    }),
}),

defineField({
  name: 'formErrorMessage',
  title: 'Form Error Message',
  description:
    'Shown if the contact form fails to send.',
  type: 'localeText',
  group: 'content',
  validation: (Rule) =>
    Rule.custom((value, context) => {
      const {fields, formSuccessMessage, submitButtonLabel} =
        context.parent as {
          fields?: unknown[]
          formSuccessMessage?: unknown
          submitButtonLabel?: unknown
        }

      const anyFieldProvided =
        fields?.length ||
        formSuccessMessage ||
        value ||
        submitButtonLabel

      if (anyFieldProvided && !value) {
        return 'Error message is required when the contact form is configured.'
      }

      return true
    }),
}),

defineField({
  name: 'submitButtonLabel',
  title: 'Submit Button Label',
  description:
    'Label for the submit button on the contact form.',
  type: 'localeString',
  group: 'content',
  validation: (Rule) =>
    Rule.custom((value, context) => {
      const {fields, formSuccessMessage, formErrorMessage} =
        context.parent as {
          fields?: unknown[]
          formSuccessMessage?: unknown
          formErrorMessage?: unknown
        }

      const anyFieldProvided =
        fields?.length ||
        formSuccessMessage ||
        formErrorMessage ||
        value

      if (anyFieldProvided && !value) {
        return 'Submit button label is required when the contact form is configured.'
      }

      return true
    }),
}),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'seo',
      group: 'seo',
      hidden: ({ document }) =>
    document?.displayMode !== 'subpage'
    }),
  ],
  preview: {
    prepare() {
      return {
        title: 'Contact Page',
      }
    },
  },
})