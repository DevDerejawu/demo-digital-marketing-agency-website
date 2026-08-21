import content from '../generated/content.json';
import { type AllContentResponse } from '../types/content';

export function siteContent(): AllContentResponse {
  return content as AllContentResponse;
}

// Individual accessors with fallback for optional documents
export function siteSettings() {
  return siteContent().siteSettings;
}

export function hero() {
  return siteContent().hero;
}

export function howItWorks(){
  return siteContent().howItWorksSection
}

export function contact() {
  return siteContent().contact;
}

export function leadForm() {
  return siteContent().leadForm;
}

export function formDestination() {
  return siteContent().formDestination;
}

// OPTIONAL documents - return null/undefined if not present
export function about() {
  return siteContent().about;
}

export function servicesSection() {
  return siteContent().servicesSection;
}

export function featuresSection() {
  return siteContent().featuresSection;
}

export function pricingSection() {
  return siteContent().pricingSection;
}

export function portfolioSection() {
  return siteContent().portfolioSection;
}

export function testimonialsSection() {
  return siteContent().testimonialsSection;
}

export function teamSection() {
  return siteContent().teamSection;
}

export function faqSection() {
  return siteContent().faqSection;
}

export function blogSection() {
  return siteContent().blogSection;
}

export function policySection() {
  return siteContent().policySection;
}

// Helpers with proper null checks
export function blogPostBySlug(slug: string) {
  const blogSec = blogSection();
  if (!blogSec?.cards) return undefined;
  return blogSec.cards.find((post) => post.slug.current === slug);
}

export function policyBySlug(slug: string) {
  const policySec = policySection();
  if (!policySec?.cards) return undefined;
  return policySec.cards.find((policy) => policy.slug.current === slug);
}

