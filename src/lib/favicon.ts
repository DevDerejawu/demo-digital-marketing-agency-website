import { getImageUrl } from './image';
import { siteContent } from '../contents/siteContents';

export function getFaviconUrl(): string | null {
  const settings = siteContent().siteSettings;
  const logo = settings?.logo;
  
  if (!logo) return null;
  
  return getImageUrl(logo, { width: 32, quality: 100 });
}