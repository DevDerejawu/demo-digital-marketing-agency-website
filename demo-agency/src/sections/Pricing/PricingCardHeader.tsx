import { getLocalizedText } from "../../lib/locale";
import { useAppContext } from "../../contexts/AppContext";
import type { PricingCard } from "../../types/documents/pricingSection";
import { TEXT_CARD_STYLES } from "../../lib/textCardStyles";

interface PricingCardHeaderProps {
  card: PricingCard;
  formattedPrice: string;
  billingLabel: string;
  isRecommended: boolean;
}

export function PricingCardHeader({
  card,
  formattedPrice,
  billingLabel,
  isRecommended,
}: PricingCardHeaderProps) {
  const { language } = useAppContext();
  const textStyles = TEXT_CARD_STYLES["pricing"];

  const name = getLocalizedText(card.name, language);
  const description = card.description
    ? getLocalizedText(card.description, language)
    : undefined;

  return (
    <>
      {isRecommended && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          {/* Outer glow ring - infinite ping */}
          <div className="absolute inset-0 rounded-full bg-green-500/40 animate-ping-slow -z-10" />

          {/* Inner pulse ring */}
          <div className="absolute inset-0 rounded-full bg-green-500 animate-pulse-slow -z-10" />

          {/* Main badge */}
          <div className="relative bg-green-600 text-green-200 text-xs font-medium px-4 py-1 rounded-full shadow-lg">
            {language === "am" ? "በጣም ተወዳጅ" : "Most Popular"}
          </div>
        </div>
      )}

      <h3
        className={`font-semibold text-center text-xl mb-2 ${textStyles.titleColor}`}
      >
        {name}
      </h3>

      {description && (
        <p className="text-muted-foreground text-sm text-center mb-4">
          {description}
        </p>
      )}

      <div className="text-center mb-4">
        <span className="font-bold text-3xl">{formattedPrice}</span>
        <span className="text-muted-foreground text-sm ml-1">
          {billingLabel}
        </span>
      </div>
    </>
  );
}
