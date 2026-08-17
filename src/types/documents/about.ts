import type{ SectionMetaFields } from '../section';
import type{ LocaleText, LocaleString } from '../locale';
import type{ StatItem } from './hero';
import type { Seo } from '../seo';
import type { ImageWithFallback } from '../image';

export type ValueItem = {
  title: LocaleString;
  description?: LocaleText;
};

export type About = {
  _id: 'about';
  _type: 'about';
} & SectionMetaFields & {
  mission?: LocaleText;
  vision?: LocaleText;
  values?: ValueItem[];
  stats?: StatItem[];
  image?: ImageWithFallback
  seo?: Seo
};