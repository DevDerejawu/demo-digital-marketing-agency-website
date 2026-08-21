import type{ LocaleString, LocaleText } from '../locale';
import type{ CtaLink } from '../cta';
import type { ImageWithFallback } from '../image';

export type StatItem = {
  value: string;
  label: LocaleString;
};

export type Hero = {
  _id: 'hero';
  _type: 'hero';
  headline: LocaleString;
  subheadline?: LocaleText;
  backgroundImage?: ImageWithFallback
  primaryCta?: CtaLink;
  secondaryCta?: CtaLink;
  trustBadges?: StatItem[];
};