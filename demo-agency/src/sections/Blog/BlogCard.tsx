import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useAppContext } from '../../contexts/AppContext';
import { getLocalizedText } from '../../lib/locale';
import { getImageUrl } from '../../lib/image';
import { AVATAR_STYLES } from '../../lib/avatarStyles';
import { TEXT_CARD_STYLES } from '../../lib/textCardStyles';
import type { BlogPostCard as BlogPostCardType } from '../../types/documents/blogSection';

interface BlogCardProps {
  card: BlogPostCardType;
  index: number;
  subBaseUrl: string; 
  variant: 'homepage' | 'subpage';
}

export function BlogCard({ card, index, subBaseUrl, variant }: BlogCardProps) {
  const { language } = useAppContext();
  const isHomepage = variant === 'homepage';

  const title = getLocalizedText(card.title, language);
  const excerpt = getLocalizedText(card.excerpt, language);
  const coverImage = card.coverImage ? getImageUrl(card.coverImage) : null;
  const authorName = card.author?.name;
  const authorPhoto = card.author?.photo ? getImageUrl(card.author.photo) : null;

  // Get styles from mappings
  const cardStyles = TEXT_CARD_STYLES['blog'];
  const avatarStyles = AVATAR_STYLES['blog'];

  // Get initials from author name
  const getInitials = (name: string): string => {
    if (!name) return '?';
    const parts = name.trim().split(' ');
    if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
  };

  const initials = authorName ? getInitials(authorName) : '?';

  // Format date
  const formattedDate = card.publishedAt
    ? new Date(card.publishedAt).toLocaleDateString(language === 'am' ? 'am-ET' : 'en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : undefined;

  // Categories
  const categories = card.categories || [];

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      whileHover={{ scale: 1.02 }}
      className={`group bg-card border rounded-xl overflow-hidden transition-all duration-300 hover:shadow-xl ${cardStyles.border} ${cardStyles.cardBg}`}
    >
      <Link to={`${subBaseUrl}/${card.slug.current}`} className="block">
        {/* Cover Image */}
        {coverImage ? (
          <div className="relative aspect-[16/10] overflow-hidden bg-muted">
            <img
              src={coverImage}
              alt={title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              loading="lazy"
            />
            {card.isFeatured && (
              <span className="absolute top-3 right-3 bg-primary text-primary-foreground text-xs font-medium px-3 py-1 rounded-full">
                {language === 'am' ? 'ተለይቷል' : 'Featured'}
              </span>
            )}
          </div>
        ) : (
          <div className={`${avatarStyles.border} aspect-[16/10] bg-muted flex items-center justify-center`}>
            <span className="text-muted-foreground text-sm">
              {language === 'am' ? 'ምስል የለም' : 'No image'}
            </span>
          </div>
        )}

        {/* Content */}
        <div className="p-4">
          {/* Categories */}
          {categories.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-2">
              {categories.slice(0, 3).map((category, idx) => (
                <span
                  key={idx}
                  className="text-xs bg-muted px-2 py-0.5 rounded-full text-muted-foreground"
                >
                  {category}
                </span>
              ))}
              {categories.length > 3 && (
                <span className="text-xs text-muted-foreground">+{categories.length - 3}</span>
              )}
            </div>
          )}

          {/* Title */}
          <h3 className={`font-semibold mb-1 ${isHomepage ? 'text-base md:text-lg' : 'text-xl'} ${cardStyles.titleColor}`}>
            {title}
          </h3>

          {/* Excerpt */}
          <p className={`text-muted-foreground ${isHomepage ? 'text-sm' : 'text-base'} line-clamp-2 mb-3`}>
            {excerpt}
          </p>

          {/* Author & Date */}
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            {authorPhoto ? (
              <div className={`w-10 h-10 rounded-full overflow-hidden flex-shrink-0 ${avatarStyles.border} ${avatarStyles.ring}`}>
                <img
                  src={authorPhoto}
                  alt={authorName}
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0 ${avatarStyles.bg} ${avatarStyles.textColor} ${avatarStyles.border} ${avatarStyles.ring}`}>
                {initials}
              </div>
            )}
            {authorName && <span>{authorName}</span>}
            {authorName && formattedDate && <span>•</span>}
            {formattedDate && <span>{formattedDate}</span>}
          </div>
        </div>
      </Link>
    </motion.article>
  );
}