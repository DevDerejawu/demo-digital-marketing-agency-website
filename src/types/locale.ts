import { type PortableTextBlock } from '@portabletext/types';

export type LocaleString = {
  en: string;
  am?: string;
};

export type LocaleText = {
  en: string;
  am?: string;
};

export type LocaleBlockContent = {
  en: PortableTextBlock[];
  am?: PortableTextBlock[];
};