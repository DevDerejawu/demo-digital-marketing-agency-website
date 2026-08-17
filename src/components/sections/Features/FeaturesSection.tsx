import { useAppContext } from "../../../context/AppContext";
import { featuresSection } from "../../../contents/siteContents";
import { FeatureCard } from "./FeatureCard";
import { useState } from "react";
import { getLinkMetadata } from "../../../utils/linkResolver";
import { SectionHeader } from "../../common/SectionHeader";

interface FeaturesSectionProps {
  variant?: "homepage" | "subpage";
}

export function FeaturesSection({
  variant = "homepage",
}: FeaturesSectionProps) {
  const [showAll, setShowAll] = useState(false);
  const { language } = useAppContext();
  const section = featuresSection();

  const link = getLinkMetadata(section);
  if (!section || section.enabled === false) return null;
  if (!section.cards || section.cards.length === 0) return null;

  const isHomepage = variant === "homepage";

  // Separate featured and non-featured cards
  const featuredCards = section.cards.filter((card: any) => card.isFeatured);
  const nonFeaturedCards = section.cards.filter(
    (card: any) => !card.isFeatured,
  );

  // Determine which cards to show
  const getDisplayCards = () => {
    if (!isHomepage) return section.cards;

    if (showAll) {
      return section.cards;
    } else {
      let cards = [...featuredCards];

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

  const featuredLabel = language === "am" ? "የተለዩ ባህሪዎች" : "Featured Features";
  const availableLabel =
    language === "am" ? "የሚገኙ ባህሪዎች" : "Available Features";

  const hasFeatured = featuredCards.length > 0;
  const hasNonFeatured = nonFeaturedCards.length > 0;
  const showSectionLabels = isHomepage && !showAll;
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

        {/* Featured Features Section */}
        {showSectionLabels && hasFeatured && (
          <div className="mb-8">
            <h3 className="text-xl font-semibold mb-4 text-center">
              {featuredLabel}
            </h3>
            <div className={`grid ${getGridCols(featuredCards.length)} gap-6`}>
              {featuredCards.map((card: any, index: number) => (
                <FeatureCard
                  key={card._key}
                  card={card}
                  index={index}
                  variant={variant}
                />
              ))}
            </div>
          </div>
        )}

        {/* Available Features Section */}
        {showSectionLabels && hasNonFeatured && (
          <div>
            <h3 className="text-xl font-semibold mb-4 text-center">
              {availableLabel}
            </h3>
            <div
              className={`grid ${getGridCols(nonFeaturedCards.length)} gap-6`}
            >
              {displayCards
                .filter((card: any) => !card.isFeatured)
                .map((card: any, index: number) => (
                  <FeatureCard
                    key={card._key}
                    card={card}
                    index={index}
                    variant={variant}
                  />
                ))}
            </div>
          </div>
        )}

        {/* When showing all */}
        {!showSectionLabels && (
          <div className={`grid ${getGridCols(displayCards.length)} gap-6`}>
            {displayCards.map((card: any, index: number) => (
              <FeatureCard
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
                  : "Show All Features"}
              <span>{showAll ? "↑" : "→"}</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
