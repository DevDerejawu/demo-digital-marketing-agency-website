import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'pricingCard',
  title: 'Pricing Package',
  type: 'object',
  fields: [
    // ============================================
    // BASIC INFO (Required)
    // ============================================
    defineField({
      name: 'name',
      title: 'Package Name',
      type: 'localeString',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Short Description',
      type: 'localeText',
      description: 'Shown on the pricing card.',
    }),
    defineField({
      name: 'price',
      title: 'Price',
      type: 'object',
      fields: [
        { name: 'amount', type: 'number', validation: (Rule) => Rule.required().positive() },
        {
          name: 'currency',
          type: 'string',
          options: {
            list: [
              { title: 'ETB', value: 'ETB' },
              { title: 'USD', value: 'USD' },
              { title: 'EUR', value: 'EUR' },
              { title: 'GBP', value: 'GBP' },
              { title: 'KES', value: 'KES' },
            ],
          },
          initialValue: 'ETB',
        },
        {
          name: 'billingPeriod',
          type: 'string',
          options: {
            list: [
              { title: 'One-time', value: 'one-time' },
              { title: 'Monthly', value: 'monthly' },
              { title: 'Yearly', value: 'yearly' },
            ],
          },
          initialValue: 'monthly',
        },
      ],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'features',
      title: 'Feature Checklist',
      description: 'Bullet points shown on the pricing card.',
      type: 'array',
      of: [{ type: 'localeString' }],
    }),
    defineField({
      name: 'isRecommended',
      title: 'Mark as "Most Popular"',
      type: 'boolean',
      initialValue: false,
    }),

    // ============================================
    // PRIMARY CTA (Override Section Default)
    // ============================================
    defineField({
      name: 'ctaMode',
      title: 'Override CTA Mode',
      description: 'Leave empty to use the section default.',
      type: 'string',
      options: {
        list: [
          { title: 'Use Section Default', value: '' },
          { title: '📋 Pop-up Form', value: 'popup-form' },
          { title: '🔗 CTA Link', value: 'cta-link' },
        ],
        layout: 'radio',
      },
      initialValue: '',
    }),

    // Override Pop-up Form Fields (for popup-form mode)
    defineField({
      name: 'popupFormFields',
      title: 'Override Pop-up Form Fields',
      description: 'Leave empty to use the section default.',
      type: 'array',
      of: [{ type: 'formField' }],
      hidden: ({ parent }) => parent?.ctaMode !== 'popup-form',
    }),

    defineField({
      name: 'popupButtonLabel',
      title: 'Pop-up Button Label',
      description: 'Custom label for the pop-up CTA button. Leave empty to use default.',
      type: 'localeString',
      hidden: ({ parent }) => parent?.ctaMode !== 'popup-form',
    }),
    // Override CTA Link (for cta-link mode)
    defineField({
      name: 'ctaLink',
      title: 'Override CTA Link',
      type: 'ctaLink',
      hidden: ({ parent }) => parent?.ctaMode !== 'cta-link',
    }),

    // ============================================
    // DETAIL PAGE (Optional)
    // ============================================
    defineField({
      name: 'detailPage',
      title: 'Detail Page',
      description: 'Configure a dedicated detail page for this package.',
      type: 'object',
      fields: [
        defineField({
          name: 'slug',
          title: 'URL Slug',
          description: 'e.g., "growth-package" → /pricing/growth-package',
          type: 'slug',
          options: { source: 'name.en', maxLength: 96 },
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: 'detailedDescription',
          title: 'Detailed Description',
          type: 'localeBlockContent',
          description: 'Full description shown on the detail page.',
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: 'features',
          title: 'Detailed Features List',
          type: 'array',
          of: [{ type: 'localeString' }],
          description: 'More detailed features than the card summary.',
          validation: (Rule) => Rule.required().min(1),
        }),
        defineField({
          name: 'faqs',
          title: 'Package-specific FAQs',
          type: 'array',
          of: [{ type: 'faqCardItem' }],
          description: 'Questions specific to this package.',
        }),
        defineField({
          name:'seo',
          title: 'SEO',
          type: 'seo',
          description: 'Only used when Display Mode is set to Standalone Sub-Page.',
        })
      ],
    }),
  ],
  preview: {
    select: {
      title: 'name.en',
      amount: 'price.amount',
      currency: 'price.currency',
      recommended: 'isRecommended',
      mode: 'ctaMode',
      hasDetail: 'detailPage.slug.current',
    },
    prepare({ title, amount, currency, recommended, mode, hasDetail }) {
      const modeLabels: Record<string, string> = {
        'popup-form': '📋 Pop-up',
        'cta-link': '🔗 Link',
      };
      const detailIcon = hasDetail ? ' 📄' : '';
      return {
        title: title || 'Pricing Package',
        subtitle: `${amount || 0} ${currency || 'ETB'}${recommended ? ' ⭐' : ''} · ${modeLabels[mode] || 'Default'}${detailIcon}`,
      }
    },
  },
})