import {defineField} from 'sanity'

/**
 * Shared field set for every Unified Section Document
 * (servicesSection, featuresSection, pricingSection, portfolioSection,
 * testimonialsSection, teamSection, faqSection).
 *
 * This is NOT a Sanity object type — reference-type fields (used by
 * ctaLink.internalTarget) can only target real top-level document
 * schemas, so these fields must be spread directly into each section
 * document's own `fields` array rather than nested inside a shared
 * object. Import and spread this at the top of every section schema:
 *
 *   fields: [
 *     ...sectionMetaFields(),
 *     // ...this section's own card array field goes after
 *   ]
 */
export function sectionMetaFields() {
  return [
    defineField({
      name: 'enabled',
      title: 'Show this section on the website',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'sectionTitle',
      title: 'Section Title',
      type: 'localeString',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'sectionSubtitle',
      title: 'Section Subtitle',
      type: 'localeText',
    }),
    defineField({
      name: 'introBody',
      title: 'Intro Body',
      description: 'Optional rich text content shown between the subtitle and cards. Use for longer introductions, bullet lists, or explanatory text.',
      type: 'localeBlockContent',
    }),
    defineField({
      name: 'displayMode',
      title: 'Display Mode',
      description: 'Controls whether this section appears on the homepage or as its own page.',
      type: 'string',
      options: {
        list: [
          {title: 'Inline Homepage Section (Scroll Target)', value: 'homepage'},
          {title: 'Standalone Sub-Page (Separate URL Route)', value: 'subpage'},
        ],
        layout: 'radio',
      },
      initialValue: 'homepage',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'anchorId',
      title: 'Anchor ID',
      description: 'Used for in-page scrolling, e.g. "services" becomes /#services.',
      type: 'string',
      hidden: ({parent}) => parent?.displayMode !== 'homepage',
      validation: (Rule) =>
        Rule.custom((value, context: any) => {
          if (context.parent?.displayMode === 'homepage' && !value) {
            return 'Anchor ID is required when Display Mode is set to Homepage Section'
          }
          return true
        }),
    }),
    defineField({
      name: 'slug',
      title: 'URL Slug',
      description: 'Used as the page route, e.g. "services" becomes /services.',
      type: 'slug',
      options: {source: 'sectionTitle.en', maxLength: 96},
      hidden: ({parent}) => parent?.displayMode !== 'subpage',
      validation: (Rule) =>
        Rule.custom((value, context: any) => {
          if (context.parent?.displayMode === 'subpage' && !value?.current) {
            return 'URL Slug is required when Display Mode is set to Standalone Sub-Page'
          }
          return true
        }),
    }),
    defineField({
      name: 'navPriority',
      title: 'Navigation Priority',
      description: 'Controls order in navigation. Lower numbers appear first. 1-3 = main nav, 4+ = in "More" dropdown.',
      type: 'number',
      initialValue: 10,
      validation: (Rule) => Rule.min(1).max(100),
    }),
    
    // NEW FIELD 2: Custom Navigation Label
    defineField({
      name: 'navLabel',
      title: 'Navigation Label',
      description: 'Custom label for navigation menu. Leave blank to use default (e.g., "Services", "Portfolio", if the label lengthe is greater than 15 characters, it will be truncated for layout purposes.).',
      type: 'localeString',
    }),
  ]
}