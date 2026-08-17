import { portfolioSection } from "../../../contents/siteContents";
import { SectionHeader } from "../../common/SectionHeader";
import { PortfolioCard } from "./PortfolioCard";

interface PortfolioSectionProps {
  variant?: "homepage" | "subpage";
}

export function PortfolioSection({
  variant = "homepage",
}: PortfolioSectionProps) {
  const section = portfolioSection();

  if (!section || section.enabled === false) return null;
  if (!section.cards || section.cards.length === 0) return null;

  const isHomepage = variant === "homepage";

  // For homepage: show only featured projects (max 6)
  let displayCards = section.cards;
  if (isHomepage) {
    const featured = section.cards.filter((card) => card.isFeatured);
    displayCards =
      featured.length > 0 ? featured.slice(0, 6) : section.cards.slice(0, 6);
  }

  const getGridCols = (cardCount: number) => {
    if (isHomepage) {
      if (cardCount === 1) return "grid-cols-1 max-w-md mx-auto";
      if (cardCount === 2)
        return "grid-cols-1 md:grid-cols-2 max-w-3xl mx-auto";
      return "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";
    }
    return "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";
  };

  const sectionPadding = isHomepage ? "py-12 md:py-16" : "py-8 md:py-12";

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
        <div className={`grid ${getGridCols(displayCards.length)} gap-4`}>
          {displayCards.map((card, index) => (
            <PortfolioCard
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
