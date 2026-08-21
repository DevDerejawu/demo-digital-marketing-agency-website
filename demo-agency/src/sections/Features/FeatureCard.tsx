import { motion } from 'framer-motion';
import { getLocalizedText } from '../../lib/locale';
import { getIconStyle } from '../../lib/icons';
import { useAppContext } from '../../contexts/AppContext';

interface FeatureCardProps {
  card: any;
  index: number;
  variant: 'homepage' | 'subpage';
}

export function FeatureCard({ card, index, variant }: FeatureCardProps) {
  const { language } = useAppContext();

  const title = getLocalizedText(card.title, language);
  const description = getLocalizedText(card.description, language);
  const iconStyle = getIconStyle(card.icon, 'features');
  const IconComponent = iconStyle?.icon;

  const isHomepage = variant === 'homepage';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className={`group text-center p-6 rounded-xl border border-border bg-card transition-all duration-500 hover:shadow-lg hover:border-primary/50 hover:scale-y-105 hover:transform-y-1 ${
        isHomepage ? '' : 'p-8'
      } ${iconStyle?.border || 'border-border'} ${iconStyle?.cardBg || ''}`}
    >
      {/* Icon with centered container */}
      <div className="flex justify-center items-center mb-4">
        <div className={`rounded-full p-3 ${iconStyle?.iconBg || 'bg-muted'}  `}>
          {IconComponent && (
            <IconComponent
              size={isHomepage ? 28 : 32}
              strokeWidth={1.5}
              className={`${iconStyle?.iconColor || 'text-primary'} `}
            />
          )}
        </div>
      </div>

      {/* Title */}
      <h3 className={`font-semibold mb-2 ${isHomepage ? 'text-xl' : 'text-2xl'} ${iconStyle?.textColor || ''}`}>
        {title}
      </h3>

      {/* Description */}
      {description && (
        <p className="text-muted-foreground text-sm">{description}</p>
      )}
    </motion.div>
  );
}