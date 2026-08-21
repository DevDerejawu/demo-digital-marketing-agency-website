import { blogSection } from "../../contents/siteContents";
import { BlogCard } from "./BlogCard";
import { SectionHeader } from "../../shared/SectionHeader";
import { mainSlug } from "../../lib/mainSlug";


interface BlogSectionProps {
  variant?: "homepage" | "subpage";
}

export function BlogSection({ variant = "homepage" }: BlogSectionProps) {
  const section = blogSection();

  if (!section || section.enabled === false) return null;
  if (!section.cards || section.cards.length === 0) return null;
  
  const subBaseUrl = mainSlug(section, 'blog');

  const isHomepage = variant === "homepage";

  // Sort by published date (newest first)
  const sortedCards = [...section.cards].sort((a, b) => {
    if (!a.publishedAt) return 1;
    if (!b.publishedAt) return -1;
    return (
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
  });

  // For homepage: show featured first, then fill with latest
  let displayCards = sortedCards;
  if (isHomepage) {
    const featured = sortedCards.filter((card) => card.isFeatured);
    const nonFeatured = sortedCards.filter((card) => !card.isFeatured);
    const featuredToShow = featured.slice(0, 3);
    const remainingSlots = 6 - featuredToShow.length;
    const nonFeaturedToShow = nonFeatured.slice(0, remainingSlots);
    displayCards = [...featuredToShow, ...nonFeaturedToShow];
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
            <BlogCard
              key={card._key}
              subBaseUrl={subBaseUrl}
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
