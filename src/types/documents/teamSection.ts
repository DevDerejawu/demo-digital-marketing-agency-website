import type { ImageWithFallback } from '../image';
import type{ LocaleString, LocaleText } from '../locale';
import type{ SectionMetaFields } from '../section';
import type { Seo } from '../seo';
import type{ SocialLink } from './siteSettings';

export type TeamCard = {
  _key: string;
  fullName: string;
  role: LocaleString;
  bio?: LocaleText;
  photo?: ImageWithFallback
  socialLinks?: SocialLink[];
};

export type TeamSection = {
  _id: 'teamSection';
  _type: 'teamSection';
} & SectionMetaFields & {
  cards: TeamCard[];
  seo?: Seo
};