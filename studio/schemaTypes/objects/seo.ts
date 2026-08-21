import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'seo',
  title: 'SEO',
  type: 'object',
  description: 'Search engine optimization settings for this page.',
  options: {
    collapsible: true,
    collapsed: true,
  },
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'social', title: 'Social Sharing'},
    {name: 'sitemap', title: 'Sitemap'},
    {name: 'advanced', title: 'Advanced'},
  ],
  fields: [
    // ============================================
    // CONTENT SEO (Group: content)
    // ============================================
    
    defineField({
      name: 'metaTitle',
      title: 'Meta Title',
      type: 'localeString',
      description: 'Appears in search results and browser tabs. Keep under 60 characters.',
      group: 'content',
      validation: (Rule) => Rule.required()
    }),
    
    defineField({
      name: 'metaDescription',
      title: 'Meta Description',
      type: 'localeText',
      description: 'Appears below the title in search results. Keep under 160 characters.',
      group: 'content',
      validation: (Rule) => Rule.required(),
    }),
    
    defineField({
      name: 'focusKeyword',
      title: 'Focus Keyword',
      type: 'string',
      description: 'The main keyword this page should rank for.',
      group: 'content',
    }),
    
    defineField({
      name: 'keywords',
      title: 'Additional Keywords',
      type: 'array',
      of: [{type: 'string'}],
      description: 'Related keywords to help search engines understand your content.',
      group: 'content',
    }),
    
    // ============================================
    // SOCIAL SHARING (Group: social)
    // ============================================
    
    defineField({
      name: 'ogTitle',
      title: 'Social Media Title',
      type: 'localeString',
      description: 'Shown when shared on Facebook, LinkedIn, etc. Leave blank to use Meta Title.',
      group: 'social',
    }),
    
    defineField({
      name: 'ogDescription',
      title: 'Social Media Description',
      type: 'localeText',
      description: 'Shown when shared on social media. Leave blank to use Meta Description.',
      group: 'social',
    }),
    
    defineField({
      name: 'ogImage',
      title: 'Social Sharing Image',
      type: 'imageWithFallback',
      description: 'Recommended: 1200x630px. Shown when shared on social media.',
      group: 'social',
      options: {hotspot: true},
    }),
    
    // ============================================
    // SITEMAP (Group: sitemap)
    // ============================================
    
    defineField({
      name: 'priority',
      title: 'Sitemap Priority',
      type: 'number',
      description: 'Priority of this page in the sitemap (0.0 to 1.0). Higher means more important.',
      group: 'sitemap',
      options: {
        list: [
          {title: '0.0', value: 0.0},
          {title: '0.1', value: 0.1},
          {title: '0.2', value: 0.2},
          {title: '0.3', value: 0.3},
          {title: '0.4', value: 0.4},
          {title: '0.5', value: 0.5},
          {title: '0.6', value: 0.6},
          {title: '0.7', value: 0.7},
          {title: '0.8', value: 0.8},
          {title: '0.9', value: 0.9},
          {title: '1.0', value: 1.0},
        ],
      },
      initialValue: 0.5,
    }),
    
    defineField({
      name: 'changeFrequency',
      title: 'Sitemap Change Frequency',
      type: 'string',
      description: 'How often this page content changes. Used for sitemap generation.',
      group: 'sitemap',
      options: {
        list: [
          {title: 'Always', value: 'always'},
          {title: 'Hourly', value: 'hourly'},
          {title: 'Daily', value: 'daily'},
          {title: 'Weekly', value: 'weekly'},
          {title: 'Monthly', value: 'monthly'},
          {title: 'Yearly', value: 'yearly'},
          {title: 'Never', value: 'never'},
        ],
        layout: 'dropdown',
      },
      initialValue: 'weekly',
    }),
    
    // ============================================
    // ADVANCED (Group: advanced)
    // ============================================
    
    defineField({
      name: 'noIndex',
      title: 'Hide from Search Engines',
      type: 'boolean',
      description: 'Check this to prevent this page from appearing in search results.',
      group: 'advanced',
      initialValue: false,
    }),
    
    defineField({
      name: 'noFollow',
      title: 'Don\'t Follow Links',
      type: 'boolean',
      description: 'Check this to tell search engines not to follow links on this page.',
      group: 'advanced',
      initialValue: false,
    }),
  ],
  preview: {
    select: {
      title: 'metaTitle.en',
    },
    prepare({title}) {
      return {
        title: title || 'SEO',
        subtitle: 'Search Engine Optimization',
      }
    },
  },
})