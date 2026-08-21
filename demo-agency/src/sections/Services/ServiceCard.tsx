import { motion } from 'framer-motion';
import { getLocalizedText } from '../../lib/locale';
import { getImageUrl } from '../../lib/image';
import { getIconStyle } from '../../lib/icons'; 
import { useAppContext } from '../../contexts/AppContext';

interface ServiceCardProps {
  card: any;
  index: number;
  variant: 'homepage' | 'subpage';
}

export function ServiceCard({ card, index, variant }: ServiceCardProps) {
  const { language } = useAppContext();

  const title = getLocalizedText(card.title, language);
  const description = getLocalizedText(card.shortDescription, language);
  const imageUrl = card.image ? getImageUrl(card.image) : null;
  const iconStyle = getIconStyle(card.icon, 'services');
  const IconComponent = iconStyle?.icon;

  const isHomepage = variant === 'homepage';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className={`group bg-card border rounded-xl p-6 hover:shadow-lg transition-shadow ${
        isHomepage ? '' : 'p-8'
      } ${iconStyle.border} ${iconStyle.cardBg }`}
    >
      {/* Icon with container */}
      {IconComponent && (
      <div className="flex justify-center items-center mb-4">
        <div className={`rounded-full p-3 mb-4 mx-auto ${iconStyle?.iconBg || 'bg-muted'}`}>
          <IconComponent
            size={isHomepage ? 28 : 32}
            strokeWidth={1.5}
            className={`${iconStyle?.iconColor || 'text-primary'} flex items-center justify-center`}
          />
        </div>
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
      <h3 className={`font-semibold mb-2 ${isHomepage ? 'text-xl' : 'text-2xl'} ${iconStyle?.textColor || ''}`}>
        {title}
      </h3>

      {/* Description */}
      {description && (
        <p className="text-muted-foreground text-sm mb-4">{description}</p>
      )}
    </motion.div>
  );
}