import type{ LocaleString, LocaleText } from '../locale';
import type{ SectionMetaFields } from '../section';
import type{ CtaLink } from '../cta';
import type { Seo } from '../seo';

export type Price = {
  amount: number;
  currency: 'ETB' | 'USD' | 'EUR' | 'GBP' | 'KES';
  billingPeriod: 'one-time' | 'monthly' | 'yearly';
};

export type PricingCard = {
  _key: string;
  name: LocaleString;
  description?: LocaleText;
  price: Price;
  features?: LocaleString[];
  isRecommended?: boolean;
  cta?: CtaLink;
};

export type PricingSection = {
  _id: 'pricingSection';
  _type: 'pricingSection';
} & SectionMetaFields & {
  cards: PricingCard[];
  seo?: Seo
};