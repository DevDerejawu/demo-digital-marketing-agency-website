import type{ PortableTextBlock } from '@portabletext/types';

/**
 * Extract plain text from PortableText blocks
 */
export function extractPlainText(blocks: PortableTextBlock[]): string {
  if (!blocks || !blocks.length) return '';
  return blocks
    .map((block) =>
      block.children?.map((child) => child.text).join('') || ''
    )
    .join(' ');
}