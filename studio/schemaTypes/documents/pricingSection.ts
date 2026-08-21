import { defineField, defineType } from 'sanity'
import { sectionMetaFields } from '../objects/sectionMetaFields'

export default defineType({
  name: 'pricingSection',
  title: 'Pricing Section',
  type: 'document',
  icon: () => '💳',
  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    ...sectionMetaFields().map((field) => ({ ...field, group: 'content' })),

    // ============================================
    // DEFAULT CTA CONFIGURATION (Section Level)
    // ============================================
    defineField({
      name: 'defaultCtaMode',
      title: 'Default CTA Mode',
      description: 'This applies to all packages unless overridden per package.',
      type: 'string',
      group: 'content',
      options: {
        list: [
          { title: '📋 Pop-up Form', value: 'popup-form' },
          { title: '🔗 CTA Link (Internal/External)', value: 'cta-link' },
        ],
        layout: 'radio',
      },
      initialValue: 'popup-form',
      validation: (Rule) => Rule.required(),
    }),

    // Default Pop-up Form Fields (for popup-form mode)
    defineField({
      name: 'defaultPopupFormFields',
      title: 'Default Pop-up Form Fields',
      description: 'Used for all packages with popup-form mode (unless overridden).',
      type: 'array',
      group: 'content',
      of: [{ type: 'formField' }],
      hidden: ({ parent }) => parent?.defaultCtaMode !== 'popup-form',
      validation: (Rule) =>
        Rule.custom((value, context) => {
          const parent = context.parent as { defaultCtaMode?: string };
          if (parent?.defaultCtaMode === 'popup-form' && (!value || value.length === 0)) {
            return 'You must add at least one form field when using pop-up form mode.';
          }
          return true;
        }),
    }),

    defineField({
      name: 'defaultPopupButtonLabel',
      title: 'Default Pop-up Button Label',
      description: 'Default label for pop-up CTA buttons. Used unless overridden per package.',
      type: 'localeString',
      hidden: ({ parent }) => parent?.defaultCtaMode !== 'popup-form',
    }),
    // Default CTA Link (for cta-link mode)
    defineField({
      name: 'defaultCtaLink',
      title: 'Default CTA Link',
      description: 'Used for all packages with cta-link mode (unless overridden).',
      type: 'ctaLink',
      group: 'content',
      hidden: ({ parent }) => parent?.defaultCtaMode !== 'cta-link',
      validation: (Rule) =>
        Rule.custom((value, context) => {
          const parent = context.parent as { defaultCtaMode?: string };
          if (parent?.defaultCtaMode === 'cta-link' && !value) {
            return 'You must provide a CTA link when using CTA link mode.';
          }
          return true;
        }),
    }),

    // ============================================
    // PRICING PACKAGES
    // ============================================
    defineField({
      name: 'cards',
      title: 'Pricing Packages',
      type: 'array',
      group: 'content',
      of: [{ type: 'pricingCard' }],
      validation: (Rule) => Rule.min(1),
    }),

    // SEO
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
    prepare({ title, cardCount, enabled }) {
      return {
        title: title || 'Pricing Section',
        subtitle: `${cardCount ?? 0} package(s)${enabled ? '' : ' · Hidden'}`,
      }
    },
  },
})