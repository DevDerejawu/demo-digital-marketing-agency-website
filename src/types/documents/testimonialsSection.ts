import type { ImageWithFallback } from '../image';
import type{ LocaleString, LocaleText } from '../locale';
import type{ SectionMetaFields } from '../section';
import type { Seo } from '../seo';

export type TestimonialCard = {
  _key: string;
  clientName: string;
  position?: LocaleString;
  company?: string;
  location?: string;
  quote: LocaleText;
  avatar?: ImageWithFallback
};

export type TestimonialsSection = {
  _id: 'testimonialsSection';
  _type: 'testimonialsSection';
} & SectionMetaFields & {
  cards: TestimonialCard[];
  seo?:Seo
};