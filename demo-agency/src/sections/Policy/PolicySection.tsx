import { policySection } from "../../contents/siteContents";
import { PolicyCard } from "./PolicyCard";
import { SectionHeader } from "../../shared/SectionHeader";
import { mainSlug } from "../../lib/mainSlug";

interface PolicySectionProps {
  variant?: "homepage" | "subpage";
}

export function PolicySection({ variant = "homepage" }: PolicySectionProps) {
  const section = policySection();

  if (!section || section.enabled === false) return null;
  if (!section.cards || section.cards.length === 0) return null;
  
  const subBaseUrl = mainSlug(section, 'policy');
  const isHomepage = variant === "homepage";
  const displayCards = isHomepage ? section.cards.slice(0, 6) : section.cards;
  const getGridCols = (cardCount: number) => {
    if (isHomepage) {
      if (cardCount === 1) return "grid-cols-1 max-w-md mx-auto";
      if (cardCount === 2)
        return "grid-cols-1 md:grid-cols-2 max-w-3xl mx-auto";
      return "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";
    }
    return "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";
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
            <PolicyCard
              key={card._key}
              card={card}
              index={index}
              baseSubUrl={subBaseUrl}
              variant={variant}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
