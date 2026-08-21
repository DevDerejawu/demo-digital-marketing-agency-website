import type{ LocaleString, LocaleText } from '../locale';
import type{ SectionMetaFields } from '../section';
import type{ Seo } from '../seo';

export type LayoutStyle = 'numbered-grid' | 'timeline' | 'flowchart';

export type HowItWorksCard = {
  _key: string;
  stepNumber: number;
  icon: string;
  title: LocaleString;
  description: LocaleText;
};

export type HowItWorksSection = {
  _id: 'howItWorksSection';
  _type: 'howItWorksSection';
} & SectionMetaFields & {
  layoutStyle: LayoutStyle;
  cards: HowItWorksCard[];
  seo?: Seo;
};