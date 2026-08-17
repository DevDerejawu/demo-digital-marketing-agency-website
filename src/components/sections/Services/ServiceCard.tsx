import { motion } from 'framer-motion';
import { getLocalizedText } from '../../../lib/locale';
import { getImageUrl } from '../../../lib/image';
import { getIcon } from '../../../lib/icons';
import { useAppContext } from '../../../context/AppContext';

interface ServiceCardProps {
  card: any;
  index: number;
  variant: 'homepage' | 'subpage';
}

export function ServiceCard({ card, index, variant }: ServiceCardProps) {
  const { language } = useAppContext();
  
  const title = getLocalizedText(card.title, language);
  const description = getLocalizedText(card.shortDescription, language);
  const imageUrl = card.image ? getImageUrl(card.image, { width: 600, quality: 80 }) : null;
  const IconComponent = getIcon(card.icon);

  // Card layout based on variant
  const isHomepage = variant === 'homepage';
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className={`group bg-card border rounded-xl p-6 hover:shadow-lg transition-shadow ${
        isHomepage ? '' : 'p-8'
      }`}
    >
      {/* Icon */}
      {IconComponent && (
        <div className="mb-4 text-primary">
          <IconComponent size={isHomepage ? 32 : 40} strokeWidth={1.5} />
        </div>
      )}

      {/* Image (optional) */}
      {imageUrl && (
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-48 object-cover rounded-lg mb-4"
        />
      )}

      {/* Title */}
      <h3 className={`font-semibold mb-2 ${isHomepage ? 'text-xl' : 'text-2xl'}`}>
        {title}
      </h3>

      {/* Description */}
      {description && (
        <p className="text-muted-foreground text-sm mb-4">{description}</p>
      )}
    </motion.div>
  );
}