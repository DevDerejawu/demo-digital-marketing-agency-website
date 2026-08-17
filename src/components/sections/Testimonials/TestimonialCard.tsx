import { motion } from 'framer-motion';
import { getLocalizedText } from '../../../lib/locale';
import { useAppContext } from '../../../context/AppContext';
import { getImageUrl } from '../../../lib/image';
import type { TestimonialCard as TestimonialCardType } from '../../../types/documents/testimonialsSection';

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
  const avatarUrl = card.avatar ? getImageUrl(card.avatar, { width: 100, quality: 90 }) : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className="bg-card border rounded-xl p-6 hover:shadow-lg transition-shadow"
    >
      {/* Quote */}
      <p className={`text-muted-foreground ${isHomepage ? 'text-sm' : 'text-base'} italic mb-4`}>
        "{quote}"
      </p>

      {/* Client Info */}
      <div className="flex items-center gap-3">
        {avatarUrl && (
          <img
            src={avatarUrl}
            alt={card.clientName}
            className="w-10 h-10 rounded-full object-cover"
            loading="lazy"
          />
        )}
        <div>
          <h4 className="font-semibold text-sm">{card.clientName}</h4>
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
      </div>
    </motion.div>
  );
}