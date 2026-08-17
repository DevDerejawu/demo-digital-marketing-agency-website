import type{ LocaleString, LocaleText, LocaleBlockContent } from './locale';
export type DisplayMode = 'homepage' | 'subpage';

export type SectionMetaFields = {
  enabled: boolean;
  sectionTitle: LocaleString;
  sectionSubtitle?: LocaleText;
  displayMode: DisplayMode;
  anchorId?: string;
  slug?: { current: string };
  navPriority?: number;
  navLabel?: LocaleString;    
  introBody?: LocaleBlockContent; 
};