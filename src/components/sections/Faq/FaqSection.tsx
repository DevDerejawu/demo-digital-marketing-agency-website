import { faqSection } from "../../../contents/siteContents";
import { FaqCard } from "./FaqCard";
import { SectionHeader } from "../../common/SectionHeader";

interface FaqSectionProps {
  variant?: "homepage" | "subpage";
}

export function FaqSection({ variant = "homepage" }: FaqSectionProps) {
  const section = faqSection();

  if (!section || section.enabled === false) return null;
  if (!section.cards || section.cards.length === 0) return null;

  const isHomepage = variant === "homepage";

  const displayCards = isHomepage ? section.cards.slice(0, 6) : section.cards;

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

        {/* FAQ List */}
        <div className="max-w-3xl mx-auto space-y-2">
          {displayCards.map((card, index) => (
            <FaqCard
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
