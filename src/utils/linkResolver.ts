import { siteContent } from '../contents/siteContents'; 
import { type AllContentResponse } from '../types/content';
export type ReturnedLinkType = {
  href: string;
  isAnchor: boolean;
  priority: number;
  label: { en: string; am?: string };
};

const DEFAULT_LABELS: Record<string, { en: string; am: string }> = {
  servicesSection: { en: "Services", am: "አገልግሎቶች" },
  featuresSection: { en: "Features", am: "ባህሪዎች" },
  pricingSection: { en: "Pricing", am: "ዋጋ" },
  portfolioSection: { en: "Portfolio", am: "ስራዎች" },
  testimonialsSection: { en: "Testimonials", am: "ምስክርነቶች" },
  teamSection: { en: "Team", am: "ቡድን" },
  faqSection: { en: "FAQ", am: "ተደጋጋሚ ጥያቄዎች" },
  blogSection: { en: "Blog", am: "ብሎግ" },
  policySection: { en: "Policies", am: "ፖሊሲዎች" },
  leadForm: { en: "Get Started", am: "ጀምር" },
  about: { en: "About", am: "ስለ እኛ" },
  contact: { en: "Contact", am: "ያግኙን" },
};

type ContentSection = Omit<
  AllContentResponse,
  "formDestination" | "hero" | "siteSettings"
>[keyof Omit<AllContentResponse, "formDestination" | "hero" | "siteSettings">];

export function getNavLinks(): ReturnedLinkType[] {
  const contents = siteContent();
  const { formDestination, hero, siteSettings, ...rest } = contents;
  const navLinks: ReturnedLinkType[] = [];

  for (const type of Object.keys(rest) as (keyof typeof rest)[]) {
    const content = rest[type];
    const link = getLinkMetadata(content);
    if (link) {
      navLinks.push(link);
    }
  }

  // Sort by priority (default 10 if not set)
  return navLinks.sort((a, b) => (a.priority ?? 10) - (b.priority ?? 10));
}

export function getLinkMetadata(content: ContentSection): ReturnedLinkType | null {
  if (!content || content.enabled === false) return null;
  let href = "#";
  const isAnchor = content.displayMode === "homepage";

  if (content.displayMode === "homepage") {
    href = content.anchorId ? `/#${content.anchorId}` : `/#${content._type}`;
  } else if (content.displayMode === "subpage") {
    href = content.slug?.current
      ? `/${content.slug.current}`
      : `/${content._type}`;
  }
  const label = content.navLabel
    ? { en: content.navLabel.en, am: content.navLabel.am }
    : DEFAULT_LABELS[content._type];

  const priority = content.navPriority ?? 10;

  console.log('label:', label);
  console.log("_type: ", content._type);
  console.log('content: ', content);

  return {
    href,
    isAnchor,
    priority,
    label,
  };
}

// getCtaLink should only take the cta object
export function getCtaLink(
  cta: {
    label?: { en: string; am?: string };
    linkType?: 'internal' | 'external';
    internalTarget?: { _ref: string; _type: string };
    externalUrl?: string;
  } | undefined
): ReturnedLinkType | null {
  if (!cta) return null;

  // External link
  if (cta.linkType === 'external' && cta.externalUrl) {
    return {
      href: cta.externalUrl,
      isAnchor: false,
      priority: 0,
      label: cta.label || { en: 'Link', am: 'ሊንክ' },
    };
  }

  // Internal link - look up by _ref from content
  if (cta.linkType === 'internal' && cta.internalTarget?._ref) {
    const contents = siteContent();
    const { formDestination, hero, siteSettings, ...rest } = contents;
    
    // Find the section by _ref (which matches _id)
    const section = Object.values(rest).find(
      (item) => item?._id === cta.internalTarget?._ref
    );
    
    if (section) {
      const link = getLinkMetadata(section);
      if (link) {
        return { ...link, label: cta.label || link.label };
      }
    }
  }

  return null;
}