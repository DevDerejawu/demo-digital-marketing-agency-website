import {defineField, defineType} from 'sanity'
import {sectionMetaFields} from '../objects/sectionMetaFields'

export default defineType({
  name: 'howItWorksSection',
  title: 'How It Works Section',
  type: 'document',
  icon: () => '📋',
  description: 'Step-by-step process showing how your digital marketing agency works.',
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    ...sectionMetaFields().map((field) => ({...field, group: 'content'})),

    // ============================================
    // VISUAL STYLE
    // ============================================
    defineField({
      name: 'layoutStyle',
      title: 'Layout Style',
      description: 'How the steps should be displayed.',
      type: 'string',
      group: 'content',
      options: {
        list: [
          {title: 'Numbered Grid', value: 'numbered-grid'},
          {title: 'Timeline', value: 'timeline'},
          {title: 'Flowchart', value: 'flowchart'},
        ],
        layout: 'radio',
      },
      initialValue: 'numbered-grid',
    }),

    // ============================================
    // STEPS
    // ============================================
    defineField({
      name: 'cards',
      title: 'Steps',
      type: 'array',
      group: 'content',
      of: [{type: 'howItWorksCard'}],
      validation: (Rule) =>
        Rule.required()
          .min(2)
          .max(10)
          .custom((cards: any[] | undefined) => {
            if (!cards) return true
            const stepNumbers = cards.map((c) => c.stepNumber).filter(Boolean)
            const duplicates = stepNumbers.filter(
              (num, index) => stepNumbers.indexOf(num) !== index
            )
            if (duplicates.length > 0) {
              return `Duplicate step number(s) found: ${[...new Set(duplicates)].join(
                ', '
              )}. Each step must have a unique step number.`
            }
            return true
          }),
    }),

    // ============================================
    // SEO
    // ============================================
    defineField({
      name: 'seo',
      title: 'SEO',
      description: 'Only used when Display Mode is set to Standalone Sub-Page.',
      type: 'seo',
      group: 'seo',
    }),
  ],
  preview: {
    select: {
      title: 'sectionTitle.en',
      cardCount: 'cards.length',
      enabled: 'enabled',
    },
    prepare({title, cardCount, enabled}) {
      return {
        title: title || 'How It Works Section',
        subtitle: `${cardCount ?? 0} step(s)${enabled ? '' : ' · Hidden'}`,
      }
    },
  },
})