import type { ImageWithFallback } from '../image';
import type{ LocaleString, LocaleText } from '../locale';
import type{ SectionMetaFields } from '../section';
import type { Seo } from '../seo';

export type ServiceCard = {
  _key: string;
  title: LocaleString;
  icon?: string;
  shortDescription: LocaleText;
  image?: ImageWithFallback
  isFeatured?: boolean;
};


export type ServicesSection = {
  _id: 'servicesSection';
  _type: 'servicesSection';
} & SectionMetaFields & {
  cards: ServiceCard[];
  seo?:Seo
};