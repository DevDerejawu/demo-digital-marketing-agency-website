import { motion } from 'framer-motion';
import { getLocalizedText } from '../../../lib/locale';
import { getIcon } from '../../../lib/icons';
import { useAppContext } from '../../../context/AppContext';

interface FeatureCardProps {
  card: any;
  index: number;
  variant: 'homepage' | 'subpage';
}

export function FeatureCard({ card, index, variant }: FeatureCardProps) {
  const { language } = useAppContext();
  
  const title = getLocalizedText(card.title, language);
  const description = getLocalizedText(card.description, language);
  const IconComponent = getIcon(card.icon);

  const isHomepage = variant === 'homepage';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className={`group bg-card border rounded-xl p-6 hover:shadow-lg transition-shadow text-center ${
        isHomepage ? '' : 'p-8'
      }`}
    >
      {/* Icon */}
      {IconComponent && (
        <div className="mb-4 flex justify-center text-primary">
          <IconComponent size={isHomepage ? 40 : 48} strokeWidth={1.5} />
        </div>
      )}

      {/* Title */}
      <h3 className={`font-semibold mb-2 ${isHomepage ? 'text-xl' : 'text-2xl'}`}>
        {title}
      </h3>

      {/* Description */}
      {description && (
        <p className="text-muted-foreground text-sm">{description}</p>
      )}
    </motion.div>
  );
}