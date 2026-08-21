import { Link } from "react-router-dom";
import { getLocalizedText } from "../../lib/locale";
import { useAppContext } from "../../contexts/AppContext";
import type { PricingCard } from "../../types/documents/pricingSection";
import type { ReturnedLinkType } from "../../lib/linkResolver";
import { usePackageFormPopupContext } from "../../contexts/PackageFormPopup";
interface PricingCardActionsProps {
  card: PricingCard;
  resolvedCtaMode: "popup-form" | "cta-link";
  resolvedCtaLink: ReturnedLinkType | null;
  href: string;
  isInDetailPage?: boolean;
  onDetailClick?: () => void
}
export function PricingCardActions({
  card,
  resolvedCtaMode,
  resolvedCtaLink,
  href,
  isInDetailPage=false,
  onDetailClick

}: PricingCardActionsProps) {
  const { language } = useAppContext();
  const {
    popupButtonLabel,
    setPopupButtonLabel,
    setPopupFields,
    setSelectedPackage,
    setIsPopupOpen,
  } = usePackageFormPopupContext();

  const hasDetailPage = !!card.detailPage?.slug?.current;

  // Get button label for popup form
  const handleOpenPopup = () => {
    setPopupFields(card.popupFormFields || []);
    setSelectedPackage(card);
    setPopupButtonLabel(card.popupButtonLabel || null);
    setIsPopupOpen(true);
    // Prevent body scroll
    document.body.style.overflow = "hidden";
  };
  function getPopupButtonLabel() {
    return popupButtonLabel
      ? getLocalizedText(popupButtonLabel, language)
      : language === "am"
        ? "አሁን ይጀምሩ"
        : "Get Started";
  }
  // Get CTA link label
  const getCtaLinkLabel = () => {
    if (resolvedCtaLink?.label) {
      return getLocalizedText(resolvedCtaLink.label, language);
    }
    return language === "am" ? "አሁን ይጀምሩ" : "Get Started";
  };

  const isExternal = card.ctaLink?.linkType === "external";
  const isRecommended = card.isRecommended;

  return (
    <div className={`flex flex-row gap-2 mt-auto ${isInDetailPage? "w-40 mx-auto": ""} `}>
      {/* Primary CTA Button */}
      {resolvedCtaMode === "popup-form" ? (
        <button
          onClick={onDetailClick || handleOpenPopup}
          className={` flex-1 cursor-pointer text-center px-4 py-2.5 rounded-lg font-medium text-sm transition ${
            isRecommended
              ? "bg-primary text-primary-foreground hover:opacity-90"
              : "bg-muted hover:bg-muted/80"
          }`}
        >
          {getPopupButtonLabel()}
        </button>
      ) : (
        resolvedCtaLink && (
          <Link
            to={resolvedCtaLink.href}
            className={`flex-1 text-center px-4 py-2.5 rounded-lg font-medium text-sm transition ${
              isRecommended
                ? "bg-primary text-primary-foreground hover:opacity-90"
                : "bg-muted hover:bg-muted/80"
            }`}
            {...(isExternal
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
          >
            {getCtaLinkLabel()}
          </Link>
        )
      )}

      {/* Detail Page Button */}
      {hasDetailPage && !isInDetailPage && (
        <Link
          to={href}
          className="flex-1 text-center px-4 py-2.5 cursor-pointer rounded-lg font-medium text-sm border border-border hover:bg-muted/50 transition"
        >
          {language === "am" ? "ዝርዝር" : "View Details"}
        </Link>
      )}
    </div>
  );
}
