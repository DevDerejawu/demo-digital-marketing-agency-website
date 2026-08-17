import type { ImageWithFallback } from './image';
import type{ LocaleString, LocaleText } from './locale';

export type Seo = {
  metaTitle?: LocaleString;
  metaDescription?: LocaleText;
  shareImage?: ImageWithFallback
  ogTitle?: LocaleString;
  ogDescription?: LocaleText;
  ogImage?: ImageWithFallback;
  keywords?: string[];
  priority?: number;          
  changeFrequency?: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never'; 
  noIndex?: boolean;
  noFollow?: boolean;
};