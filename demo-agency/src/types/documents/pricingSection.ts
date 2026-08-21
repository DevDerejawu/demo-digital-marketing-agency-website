import type{ LocaleString, LocaleText, LocaleBlockContent } from '../locale';
import type{ SectionMetaFields } from '../section';
import type{ CtaLink } from '../cta';
import type{ FormField } from '../form';
import type{ FaqCardItem } from './faqSection';
import type { Seo } from '../seo';

export type Price = {
  amount: number;
  currency: 'ETB' | 'USD' | 'EUR' | 'GBP' | 'KES';
  billingPeriod: 'one-time' | 'monthly' | 'yearly';
};

export type CtaMode = 'popup-form' | 'cta-link';

export type PricingCard = {
  _key: string;
  name: LocaleString;
  description?: LocaleText;
  price: Price;
  features?: LocaleString[];
  isRecommended?: boolean;

  // Primary CTA (override section default)
  ctaMode?: CtaMode;          
  popupFormFields?: FormField[];
  popupButtonLabel?: LocaleString;
  ctaLink?: CtaLink;

  // Detail Page (optional)
  detailPage?: {
    slug: { current: string };
    detailedDescription: LocaleBlockContent;
    features: LocaleString[];
    faqs?: FaqCardItem[];
    seo:Seo
  };
};

export type PricingSection = {
  _id: 'pricingSection';
  _type: 'pricingSection';
} & SectionMetaFields & {
  // Section-level defaults
  defaultCtaMode: CtaMode;
  defaultPopupFormFields: FormField[];
  defaultPopupButtonLabel?: LocaleString;
  defaultCtaLink?: CtaLink;

  cards: PricingCard[];
  seo?: Seo
};