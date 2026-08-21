
import { howItWorks } from '../../contents/siteContents';
import { SectionHeader } from '../../shared/SectionHeader';
import { HowItWorksCard } from './HowItWorksCard';

interface HowItWorksSectionProps {
  variant?: 'homepage' | 'subpage';
}

export function HowItWorksSection({ variant = 'homepage' }: HowItWorksSectionProps) {
  
  const section = howItWorks();

  if (!section || section.enabled === false) return null;
  if (!section.cards || section.cards.length === 0) return null;

  const isHomepage = variant === 'homepage';

  // Sort cards by step number
  const sortedCards = [...section.cards].sort((a, b) => a.stepNumber - b.stepNumber);

  // Grid columns based on card count
  const getGridCols = (cardCount: number) => {
    if (isHomepage) {
      if (cardCount <= 2) return 'grid-cols-1 md:grid-cols-2 max-w-3xl mx-auto';
      if (cardCount <= 3) return 'grid-cols-1 md:grid-cols-3 max-w-4xl mx-auto';
      return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4';
    }
    return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4';
  };

  const sectionPadding = isHomepage ? 'py-16 md:py-24' : 'py-12 md:py-16';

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

        {/* Steps Grid */}
        <div className={`grid ${getGridCols(sortedCards.length)} gap-8 md:gap-10`}>
          {sortedCards.map((card, index) => (
            <HowItWorksCard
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