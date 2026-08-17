import { motion } from "framer-motion";
import { useAppContext } from "../../../context/AppContext";
import { getImageUrl } from "../../../lib/image";
import type { PortfolioCard as PortfolioCardType } from "../../../types/documents/portfolioSection";

interface PortfolioCardProps {
  card: PortfolioCardType;
  index: number;
  variant: "homepage" | "subpage";
}

export function PortfolioCard({ card, index, variant }: PortfolioCardProps) {
  const { language } = useAppContext();
  const isHomepage = variant === "homepage";

  // Get first image for thumbnail
  const image = card.image;
  const imageUrl = image
    ? getImageUrl(image, { width: 800, height: 500, quality: 80 })
    : null;
  const altText = card.clientName || "Portfolio image";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className="group bg-card border rounded-xl overflow-hidden hover:shadow-lg transition-shadow"
    >
      {/* Image */}
      {imageUrl ? (
        <div className="relative aspect-video overflow-hidden bg-muted">
          <img
            src={imageUrl}
            alt={altText}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
          {/* Featured Badge */}
          {card.isFeatured && (
            <span className="absolute top-3 right-3 bg-primary text-primary-foreground text-xs font-medium px-3 py-1 rounded-full">
              {language === "am" ? "ተለይቷል" : "Featured"}
            </span>
          )}
        </div>
      ) : (
        <div className="aspect-video bg-muted flex items-center justify-center">
          <span className="text-muted-foreground text-sm">
            {language === "am" ? "ምስል የለም" : "No image"}
          </span>
        </div>
      )}

      {/* Content */}
      <div className="p-4">
        <h3
          className={`font-semibold ${isHomepage ? "text-lg" : "text-xl"} mb-1`}
        >
          {card.clientName}
        </h3>

        {/* Industry & Location */}
        <div className="flex flex-wrap gap-2 text-sm text-muted-foreground mb-2">
          {card.industry && <span>{card.industry}</span>}
          {card.industry && card.location && <span>•</span>}
          {card.location && <span>{card.location}</span>}
          {card.year && <span>• {card.year}</span>}
        </div>

        {/* Services Used */}
        {card.services && card.services.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            <p className="text-xs w-full font-semibold text-primary/70 uppercase tracking-wider">
              {language === "am" ? "አገልግሎቶች:" : "Services Used:"}
            </p>
            {card.services.map((service, idx) => (
              <span
                key={idx}
                className="text-xs bg-muted px-2 py-1 rounded-full text-muted-foreground"
              >
                {service}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
