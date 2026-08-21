import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'

// --- Absolute singletons: exist once, always, no displayMode/routing choice ---
const ABSOLUTE_SINGLETONS = ['siteSettings', 'hero', 'about', 'contact', 'leadForm', 'formDestination'] as const

// --- Unified Section Document singletons: each bundles a header + its own
//     repeatable card array, with a displayMode toggle (homepage anchor vs. sub-page) ---
const SECTION_SINGLETONS = [
  'servicesSection',
  'featuresSection',
  'pricingSection',
  'portfolioSection',
  'testimonialsSection',
  'teamSection',
  'faqSection',
  'blogSection',
  'policySection',
  'deployTrigger',
  'howItWorksSection',
] as const

const ALL_SINGLETONS = [...ABSOLUTE_SINGLETONS, ...SECTION_SINGLETONS] as const
type SingletonType = (typeof ALL_SINGLETONS)[number]

function isSingleton(typeName: string): typeName is SingletonType {
  return (ALL_SINGLETONS as readonly string[]).includes(typeName)
}

// Sidebar labels + icons for every singleton, grouped for readability.
const SINGLETON_META: Record<SingletonType, {title: string; icon: string}> = {
  // Absolute singletons
  siteSettings: {title: 'Site Settings', icon: '⚙️'},
  hero: {title: 'Homepage Hero', icon: '🏠'},
  about: {title: 'About Page', icon: '📖'},
  contact: {title: 'Contact Page', icon: '✉️'},
  leadForm: {title: 'Lead Form', icon: '📋'},
  formDestination: {title: 'Form Routing', icon: '🔀'},
  // Unified section documents
  servicesSection: {title: 'Services Section', icon: '🛠️'},
  featuresSection: {title: 'Features Section', icon: '⭐'},
  pricingSection: {title: 'Pricing Section', icon: '💳'},
  portfolioSection: {title: 'Portfolio Section', icon: '📁'},
  testimonialsSection: {title: 'Testimonials Section', icon: '💬'},
  teamSection: {title: 'Team Section', icon: '👤'},
  faqSection: {title: 'FAQ Section', icon: '❓'},
  blogSection: {title: 'Blog Section', icon: '📰'},
  policySection: {title: 'Policy Section', icon: '📄'},
  deployTrigger: {title: 'Deploy Trigger', icon: '🚀'},
  howItWorksSection: {title: 'How It Works Section', icon: '📋'},
}

function singletonListItem(S: any, typeName: SingletonType) {
  const meta = SINGLETON_META[typeName]
  return S.listItem()
    .id(typeName)
    .title(meta.title)
    .icon(() => meta.icon)
    .child(
      S.document()
        .schemaType(typeName)
        .documentId(typeName) // fixed ID — always opens the same single document, no list, no "+"
    )
}

export default defineConfig({
  name: 'default',
  title: 'Demo digital agency website',
  projectId: '1pms6g4f',
  dataset: 'production',

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            // --- Site-wide singletons ---
            S.listItem()
              .title('Site-Wide')
              .child(
                S.list()
                  .title('Site-Wide')
                  .items(ABSOLUTE_SINGLETONS.map((typeName) => singletonListItem(S, typeName)))
              ),

            S.divider(),

            // --- Unified section documents (homepage / sub-page toggle lives inside each) ---
            ...SECTION_SINGLETONS.map((typeName) => singletonListItem(S, typeName)),

            // No divider/fallback list needed below — every document type is now
            // either an absolute singleton or a section singleton. There are no
            // remaining freely-creatable repeatable collections.
          ]),
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
    // Hide every singleton from the global "+" > "Create" template picker —
    // the only instance of each should be the one already seeded.
    templates: (templates) => templates.filter((template) => !isSingleton(template.schemaType)),
  },

  document: {
    // Strip "Duplicate" for every singleton so a client can never spawn a second copy.
    actions: (input, context) =>
      isSingleton(context.schemaType) ? input.filter((action) => action.action !== 'duplicate') : input,
  },
})