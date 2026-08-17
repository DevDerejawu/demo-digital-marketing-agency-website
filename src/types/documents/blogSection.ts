import type { ImageWithFallback } from '../image';
import type{ LocaleString, LocaleText, LocaleBlockContent } from '../locale';
import type{ SectionMetaFields } from '../section';
import type { Seo } from '../seo';

export type BlogAuthor = {
  name: string;
  photo?: ImageWithFallback
};

export type BlogPostCard = {
  _key: string;
  title: LocaleString;
  slug: { current: string };
  excerpt: LocaleText;
  coverImage?: ImageWithFallback
  body: LocaleBlockContent;
  author?: BlogAuthor;
  publishedAt: string;
  categories?: string[];
  isFeatured?: boolean;
};

export type BlogSection = {
  _id: 'blogSection';
  _type: 'blogSection';
} & SectionMetaFields & {
  postsPerPage?: number;
  cards: BlogPostCard[];
  seo?: Seo
};