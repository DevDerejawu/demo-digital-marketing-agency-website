import type{ LocaleString, LocaleText } from '../locale';
import type{ SectionMetaFields } from '../section';
import type { Seo } from '../seo';

export type FeatureCard = {
  _key: string;
  title: LocaleString;
  icon?: string;
  description: LocaleText;
};

export type FeaturesSection = {
  _id: 'featuresSection';
  _type: 'featuresSection';
} & SectionMetaFields & {
  cards: FeatureCard[];
  seo?:Seo
};