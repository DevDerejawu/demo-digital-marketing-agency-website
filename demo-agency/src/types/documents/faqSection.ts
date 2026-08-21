import type{ LocaleString, LocaleBlockContent } from '../locale';
import type{ SectionMetaFields } from '../section';
import type { Seo } from '../seo';

export type FaqCardItem = {
  _key: string;
  question: LocaleString;
  answer: LocaleBlockContent;
};

export type FaqSection = {
  _id: 'faqSection';
  _type: 'faqSection';
} & SectionMetaFields & {
  cards: FaqCardItem[];
  seo?: Seo
};