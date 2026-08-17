import { Helmet } from 'react-helmet-async';
import { useAppContext } from '../../context/AppContext';
import { getLocalizedText } from '../../lib/locale';
import { siteSettings } from '../../contents/siteContents';
import { getImageUrl } from '../../lib/image';
import type { Seo as SeoType } from '../../types/seo';
import type { ImageWithFallback } from '../../types/image';

interface SeoProps {
  seo?: SeoType;
  fallbackTitle?: string;
  fallbackDescription?: string;
  fallbackImage?: ImageWithFallback
  ogType?: 'website' | 'article';
  url?: string;  
}

export function Seo({
  seo,
  fallbackTitle,
  fallbackDescription,
  fallbackImage,
  ogType = 'website',
  url,  
}: SeoProps) {
  const { language } = useAppContext();
  const settings = siteSettings();

  // Get meta title
  let metaTitle = '';
  if (seo?.metaTitle) {
    metaTitle = getLocalizedText(seo.metaTitle, language);
  } else if (settings?.seo?.metaTitle) {
    metaTitle = getLocalizedText(settings.seo.metaTitle, language);
  } else if (fallbackTitle) {
    metaTitle = fallbackTitle;
  }

  // Get meta description
  let metaDescription = '';
  if (seo?.metaDescription) {
    metaDescription = getLocalizedText(seo.metaDescription, language);
  } else if (settings?.seo?.metaDescription) {
    metaDescription = getLocalizedText(settings.seo.metaDescription, language);
  } else if (fallbackDescription) {
    metaDescription = fallbackDescription;
  }

  // Get OG title (use meta title if not set)
  let ogTitle = '';
  if (seo?.ogTitle) {
    ogTitle = getLocalizedText(seo.ogTitle, language);
  } else if (settings?.seo?.ogTitle) {
    ogTitle = getLocalizedText(settings.seo.ogTitle, language);
  } else {
    ogTitle = metaTitle;
  }

  // Get OG description (use meta description if not set)
  let ogDescription = '';
  if (seo?.ogDescription) {
    ogDescription = getLocalizedText(seo.ogDescription, language);
  } else if (settings?.seo?.ogDescription) {
    ogDescription = getLocalizedText(settings.seo.ogDescription, language);
  } else {
    ogDescription = metaDescription;
  }

  // Get OG image
  let ogImage = '';
  if (seo?.ogImage) {
    ogImage = getImageUrl(seo.ogImage, { width: 1200, height: 630, quality: 85 }) || '';
  } else if (settings?.seo?.ogImage) {
    ogImage = getImageUrl(settings.seo.ogImage, { width: 1200, height: 630, quality: 85 }) || '';
  } else if (fallbackImage) {
    ogImage = getImageUrl(fallbackImage, { width: 1200, height: 630, quality: 85 }) || '';
  }

  // Get robots meta tags
  const noIndex = seo?.noIndex ?? settings?.seo?.noIndex ?? false;
  const noFollow = seo?.noFollow ?? settings?.seo?.noFollow ?? false;

  const robotsContent = [
    noIndex ? 'noindex' : 'index',
    noFollow ? 'nofollow' : 'follow',
  ].join(', ');

  // Build canonical URL from prop or fallback to window
  // Use prop first (from React Router), fallback to window
  let canonicalUrl = url || '';
  if (!canonicalUrl && typeof window !== 'undefined') {
    canonicalUrl = `${window.location.origin}${window.location.pathname}`;
  }

  const siteName = settings?.agencyName || 'Agency';

  return (
    <Helmet>
      {/* Basic Meta */}
      <title>{metaTitle}</title>
      <meta name="description" content={metaDescription} />
      <meta name="robots" content={robotsContent} />

      {/* Canonical URL */}
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}

      {/* Open Graph */}
      <meta property="og:title" content={ogTitle} />
      <meta property="og:description" content={ogDescription} />
      <meta property="og:type" content={ogType} />
      {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}
      <meta property="og:site_name" content={siteName} />
      {ogImage && <meta property="og:image" content={ogImage} />}

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={ogTitle} />
      <meta name="twitter:description" content={ogDescription} />
      {ogImage && <meta name="twitter:image" content={ogImage} />}
    </Helmet>
  );
}