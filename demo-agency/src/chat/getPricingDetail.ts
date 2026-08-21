import { getLocalizedText } from '../lib/locale';
import { getCtaLink, type ReturnedLinkType } from '../lib/linkResolver';
import { extractPlainText } from '../lib/portableText';
import type {
  PricingCard,
  PricingSection,
  CtaMode,
} from '../types/documents/pricingSection';
import type { Seo } from '../types/seo';
import { mainSlug } from '../lib/mainSlug';

interface GetPricingDetailResult {
  seo: Seo;
  fullUrl: string;
  name: string;
  description?: string;
  detailedDescription: string;
  formattedPrice: string;
  billingLabel: string;
  isRecommended: boolean;
  ctaLink: ReturnedLinkType | null;
}

export function getPricingDetail(
  pkg: PricingCard,
  section: PricingSection,
  language: 'en' | 'am'
): GetPricingDetailResult {
  const name = getLocalizedText(pkg.name, language);
  const description = pkg.description ? getLocalizedText(pkg.description, language) : undefined;

  // Extract plain text from detail description
  const detailBlocks =
    language === 'am' && pkg.detailPage?.detailedDescription?.am
      ? pkg.detailPage.detailedDescription.am
      : pkg.detailPage?.detailedDescription?.en || [];
      console.log('pricingdetal', pkg.detailPage);
      console.log('detail blocks', detailBlocks)

  const descriptionText = extractPlainText(detailBlocks).slice(0, 160);

  const seo: Seo = {
    metaTitle: pkg.detailPage?.seo?.metaTitle || pkg.name,
    metaDescription: pkg.detailPage?.seo?.metaDescription || {
      en: descriptionText,
      am: descriptionText,
    },
  };

  

 const subBaseUrl = mainSlug(section, 'pricing');
  let fullUrl =
    `${import.meta.env.VITE_SITE_URL ?? window.location.origin}${subBaseUrl}/${pkg?.detailPage?.slug.current}`;

  const price = pkg.price;
  const amount = price?.amount || 0;
  const currency = price?.currency || 'ETB';
  const billingPeriod = price?.billingPeriod || 'monthly';

  const formattedPrice = `${currency} ${new Intl.NumberFormat().format(amount)}`;

  const getBillingLabel = (): string => {
    const labels: Record<string, { en: string; am: string }> = {
      'one-time': { en: 'One-time', am: 'አንድ ጊዜ' },
      'monthly': { en: '/month', am: '/ወር' },
      'yearly': { en: '/year', am: '/አመት' },
    };
    const label = labels[billingPeriod];
    return label ? (language === 'am' ? label.am : label.en) : '';
  };

  const resolvedCtaMode: CtaMode = pkg.ctaMode || section.defaultCtaMode;
  const resolvedCtaLink = pkg.ctaLink || section.defaultCtaLink;
  const ctaLink = resolvedCtaMode === 'cta-link' && resolvedCtaLink
    ? getCtaLink(resolvedCtaLink)
    : null;

  return {
    seo,
    fullUrl,
    name,
    description,
    detailedDescription: extractPlainText(detailBlocks),
    formattedPrice,
    billingLabel: getBillingLabel(),
    isRecommended: pkg.isRecommended || false,
    ctaLink,
  };
}