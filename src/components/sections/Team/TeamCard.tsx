import { motion } from 'framer-motion';
import { useAppContext } from '../../../context/AppContext';
import { getLocalizedText } from '../../../lib/locale';
import { getImageUrl } from '../../../lib/image';
import type { TeamCard as TeamCardType } from '../../../types/documents/teamSection';
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter, FaYoutube, FaTelegram, FaWhatsapp, FaTiktok } from 'react-icons/fa';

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
  const photoUrl = card.photo ? getImageUrl(card.photo, { width: 400, quality: 85 }) : null;

  // Platform icon mapping
  const getSocialIcon = (platform: string) => {
    const icons: Record<string, React.ReactNode> = {
      facebook: <FaFacebook className="w-4 h-4" />,
      instagram: <FaInstagram className="w-4 h-4" />,
      linkedin: <FaLinkedin className="w-4 h-4" />,
      twitter: <FaTwitter className="w-4 h-4" />,
      youtube: <FaYoutube className="w-4 h-4" />,
      telegram: <FaTelegram className="w-4 h-4" />,
      whatsapp: <FaWhatsapp className="w-4 h-4" />,
      tiktok: <FaTiktok className="w-4 h-4" />,
    };
    return icons[platform] || null;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className="bg-card border rounded-xl p-6 hover:shadow-lg transition-shadow text-center"
    >
      {/* Photo */}
      {photoUrl ? (
        <img
          src={photoUrl}
          alt={card.fullName}
          className="w-32 h-32 rounded-full object-cover mx-auto mb-4"
          loading="lazy"
        />
      ) : (
        <div className="w-32 h-32 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center text-4xl text-muted-foreground">
          {card.fullName.charAt(0)}
        </div>
      )}

      {/* Name */}
      <h3 className={`font-semibold ${isHomepage ? 'text-lg' : 'text-xl'}`}>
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
          {card.socialLinks.map((link, idx) => (
            <a
              key={idx}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition"
              aria-label={link.platform}
            >
              {getSocialIcon(link.platform)}
            </a>
          ))}
        </div>
      )}
    </motion.div>
  );
}