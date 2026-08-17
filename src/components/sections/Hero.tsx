import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { hero as heroContent } from "../../contents/siteContents";
import { getLocalizedText } from "../../lib/locale";
import { useAppContext } from "../../context/AppContext";
import { getImageUrl } from "../../lib/image";
import { getCtaLink } from "../../utils/linkResolver";

export function Hero() {
  const hero = heroContent();
  const { language } = useAppContext();

  if (!hero) return null;

  const headline = getLocalizedText(hero.headline, language);
  const subheadline = getLocalizedText(hero.subheadline, language);
  const backgroundImage = hero.backgroundImage
    ? getImageUrl(hero.backgroundImage, { width: 1920, quality: 80 })
    : null;
  const trustBadges = hero.trustBadges || [];

 const primaryLink = hero.primaryCta ? getCtaLink(hero.primaryCta) : null;
const secondaryLink = hero.secondaryCta ? getCtaLink(hero.secondaryCta) : null;

  // Get button styles
  const getButtonStyles = (variant?: string) => {
    switch (variant) {
      case "black":
        return "bg-black text-white hover:bg-black/80";
      case "white":
        return "bg-white text-black hover:bg-white/80";
      case "danger":
        return "bg-red-600 text-white hover:bg-red-700";
      default:
        return "bg-primary text-primary-foreground hover:opacity-90";
    }
  };

  return (
    <section className="relative min-h-[80vh] flex items-center overflow-hidden">
      {/* Background Image */}
      {backgroundImage && (
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${backgroundImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-black/50" />
        </div>
      )}

      {/* Gradient Background (fallback) */}
      {!backgroundImage && (
        <div className="absolute top-0 left-0 right-0 bottom-0 z-0 bg-gradient-to-br from-primary via-purple-500/30 via-pink-500/20 to-background rounded-4xl" />
      )}
      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          {/* Badge */}
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.4 }}
            className="inline-block px-3 py-1 text-sm font-medium bg-primary/10 text-primary rounded-full mb-4"
          >
            {language === "am"
              ? "የኢትዮጵያ ዲጂታል ማርኬቲንግ"
              : "Ethiopian Digital Marketing"}
          </motion.span>

          {/* Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-4 leading-tight">
            {headline}
          </h1>

          {/* Subheadline */}
          {subheadline && (
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl">
              {subheadline}
            </p>
          )}

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 mb-12">
            {primaryLink && (
              <Link
                to={primaryLink.href}
                className={`px-6 py-3 rounded-lg font-medium transition ${getButtonStyles(hero.primaryCta?.bgVariant)}`}
              >
                {language === "am"
                  ? primaryLink.label.am || primaryLink.label.en
                  : primaryLink.label.en}
              </Link>
            )}

            {secondaryLink && (
              <Link
                to={secondaryLink.href}
                className={`px-6 py-3 rounded-lg font-medium transition ${getButtonStyles(hero.secondaryCta?.bgVariant)}`}
              >
                {language === "am"
                  ? secondaryLink.label.am || secondaryLink.label.en
                  : secondaryLink.label.en}
              </Link>
            )}
          </div>

          {/* Trust Badges */}
          {trustBadges.length > 0 && (
            <div className="flex flex-wrap gap-6 md:gap-10">
              {trustBadges.map((badge, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-2xl md:text-3xl font-bold text-primary">
                    {badge.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {getLocalizedText(badge.label, language)}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
