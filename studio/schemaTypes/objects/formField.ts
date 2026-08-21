import {defineField, defineType} from 'sanity'
export default defineType({
  name: 'formField',
  title: 'Form Field',
  type: 'object',
  fields: [
    defineField({
      name: 'fieldName',
      title: 'Field Name (technical)',
      description:
        'Used internally as the submission key, e.g. "phoneNumber". Letters and numbers only, must start with a lowercase letter, no spaces.',
      type: 'string',
      validation: (Rule) =>
        Rule.required().regex(/^[a-z][a-zA-Z0-9]*$/, {
          name: 'camelCase',
          invert: false,
        }).error('Use camelCase with no spaces, e.g. fullName, phoneNumber'),
    }),
    defineField({
      name: 'label',
      title: 'Label',
      description: 'The text shown above or beside the field.',
      type: 'localeString',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'placeholder',
      title: 'Placeholder Text',
      description: 'Faint example text shown inside an empty field.',
      type: 'localeString',
    }),

    defineField({
      name: 'fieldType',
      title: 'Field Type',
      type: 'string',
      options: {
        list: [
          {title: 'Short Text', value: 'text'},
          {title: 'Email Address', value: 'email'},
          {title: 'Phone Number', value: 'tel'},
          {title: 'Number', value: 'number'},
          {title: 'Long Text (paragraph)', value: 'textarea'},
          {title: 'Dropdown (choose one)', value: 'select'},
          {title: 'Checkbox (yes/no)', value: 'checkbox'},
          {title: 'Date', value: 'date'},
        ],
      },
      initialValue: 'text',
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'options',
      title: 'Dropdown Choices',
      description: 'Only used when Field Type is "Dropdown". Add one entry per choice.',
      type: 'array',
      of: [{type: 'localeString'}],
      hidden: ({parent}) => parent?.fieldType !== 'select',
      validation: (Rule) =>
        Rule.custom((value, context: any) => {
          if (context.parent?.fieldType === 'select' && (!value || value.length < 2)) {
            return 'Add at least 2 choices for a dropdown field'
          }
          return true
        }),
    }),
    defineField({
      name: 'required',
      title: 'Required field',
      description: 'The visitor must fill this in before submitting the form.',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'width',
      title: 'Field Width',
      description: 'How much horizontal space this field takes up in the form layout.',
      type: 'string',
      validation: (Rule) => Rule.required(),
      options: {
        list: [
          {title: 'Full Width', value: 'full'},
          {title: 'Half Width', value: 'half'},
        ],
        layout: 'radio',
      },
      initialValue: 'full',
    }), 
    defineField({
      name: 'helpText',
      title: 'Help Text',
      description: 'Optional small note shown under the field, e.g. "We will never share your number."',
      type: 'localeString',
    }),
    defineField({
  name: 'validations',
  title: 'Validations',
  type: 'array',
  of: [{type: 'string'}],
  options: {
    list: [
      {title: 'Email', value: 'email'},
      {title: 'Ethiopian Phone', value: 'phone-ethiopia'},
      {title: 'International Phone', value: 'phone-international'},
      {title: 'Number Only', value: 'number-only'},
      {title: 'Text Only', value: 'text-only'},
      {title: 'Uppercase Only', value: 'uppercase'},
      {title: 'Lowercase Only', value: 'lowercase'},
      {title: 'Capitalize First', value: 'capitalize-first'},
      {title: 'URL', value: 'url'},
      {title: 'Date', value: 'date'},
      {title: 'No Spaces', value: 'no-spaces'},
      {title: 'Min Length (2)', value: 'min-length-2'},
      {title: 'Min Length (5)', value: 'min-length-5'},
      {title: 'Min Length (10)', value: 'min-length-10'},
      {title: 'Max Length (50)', value: 'max-length-50'},
      {title: 'Max Length (100)', value: 'max-length-100'},
      {title: 'Max Length (500)', value: 'max-length-500'},
    ]
  }
}),
  ],
  preview: {
    select: {
      title: 'label.en',
      fieldName: 'fieldName',
      fieldType: 'fieldType',
      required: 'required',
    },

    prepare({title, fieldName, fieldType, required}) {
      return {
        title: title || fieldName || 'Untitled field',
        subtitle: `${fieldType}${required ? ' · required' : ''} · ${fieldName}`,
      }
    }, 
  },
})