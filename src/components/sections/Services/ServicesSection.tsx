import { useAppContext } from "../../../context/AppContext";
import { servicesSection } from "../../../contents/siteContents";
import { ServiceCard } from "./ServiceCard";
import { useState } from "react";
import { getLinkMetadata } from "../../../utils/linkResolver";
import { SectionHeader } from "../../common/SectionHeader";

interface ServicesSectionProps {
  variant?: "homepage" | "subpage";
}

export function ServicesSection({
  variant = "homepage",
}: ServicesSectionProps) {
  const [showAll, setShowAll] = useState(false);
  const { language } = useAppContext();
  const section = servicesSection();

  const link = getLinkMetadata(section);

  if (!section || section.enabled === false) return null;
  if (!section.cards || section.cards.length === 0) return null;

  const isHomepage = variant === "homepage";

  // Separate featured and non-featured cards
  const featuredCards = section.cards.filter((card) => card.isFeatured);
  const nonFeaturedCards = section.cards.filter((card) => !card.isFeatured);

  // Determine which cards to show
  const getDisplayCards = () => {
    if (!isHomepage) return section.cards; // Subpage: show all

    if (showAll) {
      // Show ALL cards (featured + non-featured)
      return section.cards;
    } else {
      // Show: featured cards + fill to 5 with non-featured
      let cards = [...featuredCards];

      // Only fill if featured cards are less than 5
      if (cards.length < 5) {
        const remainingSlots = 5 - cards.length;
        const fillCards = nonFeaturedCards.slice(0, remainingSlots);
        cards = [...cards, ...fillCards];
      }

      return cards;
    }
  };

  const displayCards = getDisplayCards();

  // Determine grid columns based on card count
  const getGridCols = (cardCount: number) => {
    if (isHomepage) {
      // Homepage: responsive grid with centering
      if (cardCount === 1) {
        return "grid-cols-1 max-w-md mx-auto";
      } else if (cardCount === 2) {
        return "grid-cols-1 md:grid-cols-2 max-w-3xl mx-auto";
      } else {
        return "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";
      }
    } else {
      // Subpage: full width grid
      return "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";
    }
  };

  const sectionPadding = isHomepage ? "py-16 md:py-24" : "py-12 md:py-16";

  // Hardcoded labels
  const featuredLabel =
    language === "am" ? "የተለዩ አገልግሎቶች" : "Featured Services";
  const availableLabel =
    language === "am" ? "የሚገኙ አገልግሎቶች" : "Available Services";

  const hasFeatured = featuredCards.length > 0;
  const hasNonFeatured = nonFeaturedCards.length > 0;

  // Determine if we should show section labels (only on homepage, not showing all)
  const showSectionLabels = isHomepage && !showAll;

  // Determine if "Show All" button should appear (only if total cards > 5)
  const showToggleButton = isHomepage && section.cards.length > 5;

  return (
    <section
      className={sectionPadding}
      id={link?.isAnchor ? link.href.replace("/#", "") : ""}
    >
      <div className="container mx-auto px-4">
        {/* Header */}
        <SectionHeader
          title={section.sectionTitle}
          subtitle={section.sectionSubtitle}
          introBody={section.introBody}
          variant={variant}
        />

        {/* Featured Services Section */}
        {showSectionLabels && hasFeatured && (
          <div className="mb-8">
            <h3 className="text-xl font-semibold mb-4 text-center">
              {featuredLabel}
            </h3>
            <div className={`grid ${getGridCols(featuredCards.length)} gap-6`}>
              {featuredCards.map((card, index) => (
                <ServiceCard
                  key={card._key}
                  card={card}
                  index={index}
                  variant={variant}
                />
              ))}
            </div>
          </div>
        )}

        {/* Available Services Section (only when NOT showing all) */}
        {showSectionLabels && hasNonFeatured && (
          <div>
            <h3 className="text-xl font-semibold mb-4 text-center">
              {availableLabel}
            </h3>
            <div
              className={`grid ${getGridCols(displayCards.filter((card) => !card.isFeatured).length)} gap-6`}
            >
              {displayCards
                .filter((card) => !card.isFeatured)
                .map((card, index) => (
                  <ServiceCard
                    key={card._key}
                    card={card}
                    index={index}
                    variant={variant}
                  />
                ))}
            </div>
          </div>
        )}

        {/* When showing all, show everything in one grid without labels */}
        {!showSectionLabels && (
          <div className={`grid ${getGridCols(displayCards.length)} gap-6`}>
            {displayCards.map((card, index) => (
              <ServiceCard
                key={card._key}
                card={card}
                index={index}
                variant={variant}
              />
            ))}
          </div>
        )}

        {/* Toggle Button */}
        {showToggleButton && (
          <div className="text-center mt-12">
            <button
              onClick={() => setShowAll(!showAll)}
              className="inline-flex cursor-pointer items-center gap-2 text-primary font-medium hover:underline"
            >
              {language === "am"
                ? showAll
                  ? "አጭር ያድርጉ"
                  : "ሁሉንም ይመልከቱ"
                : showAll
                  ? "Show Less"
                  : "Show All Services"}
              <span>{showAll ? "↑" : "→"}</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
