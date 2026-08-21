import { motion } from 'framer-motion';
import { useAppContext } from '../../contexts/AppContext';
import { getLocalizedText } from '../../lib/locale';
import { getImageUrl } from '../../lib/image';
import { AVATAR_STYLES } from '../../lib/avatarStyles'; 
import { TEXT_CARD_STYLES } from '../../lib/textCardStyles';
import type { TeamCard as TeamCardType } from '../../types/documents/teamSection';
import { getIconStyle } from '../../lib/icons';

interface TeamCardProps {
  card: TeamCardType;
  index: number;
  variant: 'homepage' | 'subpage';
}

export function TeamCard({ card, index, variant }: TeamCardProps) {
  const { language } = useAppContext();
  const isHomepage = variant === 'homepage';

  const role = getLocalizedText(card.role, language);
  const bio = card.bio ? getLocalizedText(card.bio, language) : undefined;
  const photoUrl = card.photo ? getImageUrl(card.photo) : null;

  // Get styles from mappings
  const cardStyles = TEXT_CARD_STYLES['team'];
  const avatarStyles = AVATAR_STYLES['team'];

  console.log('cardStyles:', cardStyles);
console.log('avatarStyles:', avatarStyles);

  // Platform icon mapping
  

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className={`group bg-card border transition-all duration-500 hover:shadow-lg hover:border-primary/50 hover:scale-y-105 hover:transform-y-1 rounded-xl p-6 hover:shadow-lg transition-shadow text-center ${cardStyles.border} ${cardStyles.cardBg}`}
    >
      {/* Photo */}
      {photoUrl ? (
        <div className={`w-32 h-32 rounded-full overflow-hidden mx-auto mb-4 ${avatarStyles.border} ${avatarStyles.ring}`}>
          <img
            src={photoUrl}
            alt={card.fullName}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
      ) : (
        <div className={`w-32 h-32 rounded-full mx-auto mb-4 flex items-center justify-center text-4xl ${avatarStyles.bg} ${avatarStyles.textColor} ${avatarStyles.border} ${avatarStyles.ring}`}>
          {card.fullName.charAt(0)}
        </div>
      )}

      {/* Name */}
      <h3 className={`font-semibold ${isHomepage ? 'text-lg' : 'text-xl'} ${cardStyles.titleColor}`}>
        {card.fullName}
      </h3>

      {/* Role */}
      <p className="text-sm text-muted-foreground mb-2">{role}</p>

      {/* Bio */}
      {bio && (
        <p className={`text-muted-foreground ${isHomepage ? 'text-sm' : 'text-base'} mb-4`}>
          {bio}
        </p>
      )}

      {/* Social Links */}
      {card.socialLinks && card.socialLinks.length > 0 && (
  <div className="flex justify-center gap-3">
    {card.socialLinks.map((link, idx) => {
      const iconStyle = getIconStyle(link.platform, 'social');
      const Icon = iconStyle?.icon;
      
      return Icon ? (
        <a
          key={idx}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`transition hover:scale-110 ${iconStyle?.iconColor || 'text-muted-foreground hover:text-primary'}`}
          aria-label={link.platform}
        >
          <Icon className="w-10 h-10" />
        </a>
      ) : null;
    })}
  </div>
)}
    </motion.div>
  );
}