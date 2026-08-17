import type{ LocaleString, LocaleBlockContent} from '../locale';
import type{ SectionMetaFields } from '../section';
import type { Seo } from '../seo';

export type PolicyCard = {
  _key: string;
  title: LocaleString;
  slug: { current: string };
  effectiveDate?: string;
  body: LocaleBlockContent;
};

export type PolicySection = {
  _id: 'policySection';
  _type: 'policySection';
} & SectionMetaFields & {
  cards: PolicyCard[];
  seo?: Seo
};