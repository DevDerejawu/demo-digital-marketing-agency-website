import { pricingSection } from "../../../contents/siteContents";
import { PricingCard } from "./PricingCard";
import { SectionHeader } from "../../common/SectionHeader";

interface PricingSectionProps {
  variant?: "homepage" | "subpage";
}

export function PricingSection({ variant = "homepage" }: PricingSectionProps) {
  const section = pricingSection();

  if (!section || section.enabled === false) return null;
  if (!section.cards || section.cards.length === 0) return null;


  const isHomepage = variant === "homepage";

  // Sort cards: recommended first
  const sortedCards = [...section.cards].sort((a, b) => {
    if (a.isRecommended && !b.isRecommended) return -1;
    if (!a.isRecommended && b.isRecommended) return 1;
    return 0;
  });

  // Determine grid columns based on card count
  const getGridCols = (cardCount: number) => {
    if (isHomepage) {
      if (cardCount === 1) {
        return "grid-cols-1 max-w-md mx-auto";
      } else if (cardCount === 2) {
        return "grid-cols-1 md:grid-cols-2 max-w-3xl mx-auto";
      } else {
        return "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";
      }
    } else {
      return "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";
    }
  };

  const sectionPadding = isHomepage ? "py-16 md:py-24" : "py-12 md:py-16";


  return (
    <section className={sectionPadding}>
      <div className="container mx-auto px-4">
        {/* Header */}
        <SectionHeader
          title={section.sectionTitle}
          subtitle={section.sectionSubtitle}
          introBody={section.introBody}
          variant={variant}
        />

        {/* Cards Grid */}
        <div className={`grid ${getGridCols(sortedCards.length)} gap-6`}>
          {sortedCards.map((card, index) => (
            <PricingCard
              key={card._key}
              card={card}
              index={index}
              variant={variant}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
