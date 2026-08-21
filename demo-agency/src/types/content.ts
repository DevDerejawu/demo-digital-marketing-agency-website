// src/types/content.ts
import {type SiteSettings } from './documents/siteSettings';
import {type Hero } from './documents/hero';
import {type About } from './documents/about';
import {type Contact } from './documents/contact';
import {type LeadForm } from './documents/leadForm';
import { type FormDestination } from './documents/formDestination'; 
import {type ServicesSection } from './documents/servicesSection';
import {type FeaturesSection } from './documents/featuresSection';
import {type PricingSection } from './documents/pricingSection';
import {type PortfolioSection } from './documents/portfolioSection';
import {type TestimonialsSection } from './documents/testimonialsSection';
import {type TeamSection } from './documents/teamSection';
import {type FaqSection } from './documents/faqSection';
import {type BlogSection } from './documents/blogSection';
import {type PolicySection } from './documents/policySection';
import { type HowItWorksSection } from './documents/howItworksSection'; 

// REQUIRED documents - these MUST exist`
type RequiredContent = {
  siteSettings: SiteSettings;
  hero: Hero;
  contact: Contact;
  leadForm: LeadForm;
  formDestination: FormDestination;
};

// OPTIONAL documents - these may or may not exist
export type OptionalContent = {
  about?: About;
  servicesSection?: ServicesSection;
  featuresSection?: FeaturesSection;
  pricingSection?: PricingSection;
  portfolioSection?: PortfolioSection;
  testimonialsSection?: TestimonialsSection;
  teamSection?: TeamSection;
  faqSection?: FaqSection;
  blogSection?: BlogSection;
  policySection?: PolicySection;
  howItWorksSection?: HowItWorksSection;
};

export type AllContentResponse = RequiredContent & OptionalContent;