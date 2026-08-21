import {type SchemaTypeDefinition} from 'sanity'

// Objects — shared primitives
import localeString from './objects/localeString'
import localeText from './objects/localeText'
import localeBlockContent from './objects/localeBlockContent'
import socialLink from './objects/socialLink'
import ctaLink from './objects/ctaLink'
import statItem from './objects/statItem'
import seo from './objects/seo'
import formField from './objects/formField'
import formDestination from './documents/formDestination' 
import imageWithFallback from './objects/imageWithFallback'
import googleMap from './objects/googleMap'

// Objects — embedded section cards
import serviceCard from './objects/serviceCard'
import featureCard from './objects/featureCard'
import pricingCard from './objects/pricingCard'
import portfolioCard from './objects/portfolioCard'
import testimonialCard from './objects/testimonialCard'
import teamCard from './objects/teamCard'
import faqCardItem from './objects/faqCardItem'
import blogPostCard from './objects/blogPostCard'
import policyCard from './objects/policyCard'
import howItWorksCard from './objects/howItWorksCard'

// Absolute singleton documents
import siteSettings from './documents/siteSettings'
import hero from './documents/hero'
import about from './documents/about'
import contact from './documents/contact'
import leadForm from './documents/leadForm'

// Unified Section Documents (also singletons)
import servicesSection from './documents/servicesSection'
import featuresSection from './documents/featuresSection'
import pricingSection from './documents/pricingSection'
import portfolioSection from './documents/portfolioSection'
import testimonialsSection from './documents/testimonialsSection'
import teamSection from './documents/teamSection'
import faqSection from './documents/faqSection'
import blogSection from './documents/blogSection'
import policySection from './documents/policySection'
import howItWorksSection from './documents/howItWorksSection'
import deployTrigger from './documents/deployTrigger'

export const schemaTypes: SchemaTypeDefinition[] = [
  // Objects — shared primitives
  localeString,
  localeText,
  localeBlockContent,
  socialLink,
  ctaLink,
  statItem,
  seo,
  formField,
  formDestination,
  googleMap,

  // Objects — embedded section cards
  serviceCard,
  featureCard,
  pricingCard,
  portfolioCard,
  testimonialCard,
  teamCard,
  faqCardItem,
  blogPostCard,
  policyCard,
  imageWithFallback,
  howItWorksCard,

  // Absolute singleton documents
  siteSettings,
  hero,
  about,
  contact,
  leadForm,

  // Unified Section Documents
  servicesSection,
  featuresSection,
  pricingSection,
  portfolioSection,
  testimonialsSection,
  teamSection,
  faqSection,
  blogSection,
  policySection,
  deployTrigger,
  howItWorksSection
]