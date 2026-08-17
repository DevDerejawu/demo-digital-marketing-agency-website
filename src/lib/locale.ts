import { type PortableTextBlock } from '@portabletext/types';

export function getLocalizedText(
  field: { en: string; am?: string } | undefined,
  locale: 'en' | 'am'
): string {
  if (!field) return '';
  if (locale === 'am' && field.am && field.am.trim().length > 0) {
    return field.am;
  }
  return field.en || '';
}

export function getLocalizedBlockContent(
  field: { en: PortableTextBlock[]; am?: PortableTextBlock[] } | undefined,
  locale: 'en' | 'am'
): PortableTextBlock[] {
  if (!field) return [];
  if (locale === 'am' && field.am && field.am.length > 0) {
    return field.am;
  }
  return field.en || [];
}