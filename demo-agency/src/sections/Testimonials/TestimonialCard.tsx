import { motion } from 'framer-motion';
import { getLocalizedText } from '../../lib/locale';
import { useAppContext } from '../../contexts/AppContext';
import { getImageUrl } from '../../lib/image';
import { AVATAR_STYLES } from '../../lib/avatarStyles';
import { TEXT_CARD_STYLES } from '../../lib/textCardStyles';
import type { TestimonialCard as TestimonialCardType } from '../../types/documents/testimonialsSection';

interface TestimonialCardProps {
  card: TestimonialCardType;
  index: number;
  variant: 'homepage' | 'subpage';
}

export function TestimonialCard({ card, index, variant }: TestimonialCardProps) {
  const { language } = useAppContext();
  const isHomepage = variant === 'homepage';

  const quote = getLocalizedText(card.quote, language);
  const position = card.position ? getLocalizedText(card.position, language) : undefined;
  const avatarUrl = card.avatar ? getImageUrl(card.avatar) : null;

  // Get styles from mappings
  const cardStyles = TEXT_CARD_STYLES['testimonials'];
  const avatarStyles = AVATAR_STYLES['testimonials'];

  // Get initials from client name
  const getInitials = (name: string): string => {
    if (!name) return '?';
    const parts = name.trim().split(' ');
    if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
  };

  const initials = getInitials(card.clientName);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      whileHover={{ scale: 1.02 }}
      className={`group bg-card border rounded-xl p-6 transition-all duration-300 text-center ${cardStyles.border} ${cardStyles.cardBg} hover:shadow-xl`}
    >
      {/* Avatar at top */}
      <div className="flex justify-center mb-4">
        {avatarUrl ? (
          <div className={`w-32 h-32 rounded-full overflow-hidden ${avatarStyles.border} ${avatarStyles.ring}`}>
            <img
              src={avatarUrl}
              alt={card.clientName}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        ) : (
          <div className={`w-32 h-32 rounded-full flex items-center justify-center text-4xl ${avatarStyles.bg} ${avatarStyles.textColor} ${avatarStyles.border} ${avatarStyles.ring}`}>
            {initials}
          </div>
        )}
      </div>

      {/* Client Info */}
      <div>
        <h4 className={`font-semibold text-sm ${cardStyles.titleColor}`}>
          {card.clientName}
        </h4>
        {(position || card.company) && (
          <p className="text-xs text-muted-foreground">
            {position}
            {position && card.company && ' · '}
            {card.company}
          </p>
        )}
        {card.location && (
          <p className="text-xs text-muted-foreground">{card.location}</p>
        )}
      </div>

      {/* Quote */}
      <p className={`text-muted-foreground ${isHomepage ? 'text-sm' : 'text-base'} mt-6 italic mb-4`}>
        "{quote}"
      </p>
    </motion.div>
  );
}