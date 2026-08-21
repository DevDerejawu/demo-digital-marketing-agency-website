import type { ImageWithFallback } from '../image';
import type{ SectionMetaFields } from '../section';
import type { Seo } from '../seo';



export type PortfolioCard = {
  _key: string;
  clientName: string;
  industry?: string;
  location?: string;
  year?: number;
  services?: string[];
  image?: ImageWithFallback;
  isFeatured?: boolean;
};

export type PortfolioSection = {
  _id: 'portfolioSection';
  _type: 'portfolioSection';
} & SectionMetaFields & {
  cards: PortfolioCard[];
  seo?: Seo
};