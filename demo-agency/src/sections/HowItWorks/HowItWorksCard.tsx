import { motion } from 'framer-motion';
import { useAppContext } from '../../contexts/AppContext';
import { getLocalizedText } from '../../lib/locale';
import { getIconStyle } from '../../lib/icons'; 
import type { HowItWorksCard as HowItWorksCardType } from '../../types/documents/howItworksSection';

interface HowItWorksCardProps {
  card: HowItWorksCardType;
  index: number;
  variant: 'homepage' | 'subpage';
}

export function HowItWorksCard({ card, index, variant }: HowItWorksCardProps) {
  const { language } = useAppContext();
  const isHomepage = variant === 'homepage';

  const title = getLocalizedText(card.title, language);
  const description = getLocalizedText(card.description, language);
  const iconStyle = getIconStyle(card.icon, 'howItWorks');
  const IconComponent = iconStyle?.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className="group text-center p-6 rounded-xl border border-border bg-card transition-all duration-500 hover:shadow-lg hover:border-primary/50 hover:scale-105"
    >
      {/* Step Number → Icon in same row */}
      <div className="flex items-center justify-center gap-2 mb-4">
        {/* Step Number Circle */}
        <div
          className={`w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center text-lg md:text-xl font-bold border-2 transition-all duration-300 group-hover:scale-105 ${
            iconStyle?.border || 'border-primary/20'
          } ${iconStyle?.cardBg || 'bg-primary/5'} ${iconStyle?.textColor || 'text-primary'}`}
        >
          {card.stepNumber}
        </div>

        {/* Arrow */}
        <div className={`text-xl font-light ${iconStyle?.iconColor || 'text-primary'}`}>
          →
        </div>

        {/* Icon Circle */}
        {IconComponent && (
          <div
            className={`rounded-full p-2.5 md:p-3 transition-all duration-300 group-hover:scale-105 ${
              iconStyle?.iconBg || 'bg-primary/10'
            }`}
          >
            <IconComponent
              size={isHomepage ? 20 : 24}
              strokeWidth={1.5}
              className={iconStyle?.iconColor || 'text-primary'}
            />
          </div>
        )}
      </div>

      {/* Title */}
      <h3 className={`font-semibold mb-2 ${isHomepage ? 'text-lg' : 'text-xl'} ${iconStyle?.textColor || ''}`}>
        {title}
      </h3>

      {/* Description */}
      <p className={`text-muted-foreground max-w-sm mx-auto ${isHomepage ? 'text-sm' : 'text-base'}`}>
        {description}
      </p>
    </motion.div>
  );
}