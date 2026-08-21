import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useAppContext } from '../../contexts/AppContext';
import { getLocalizedText } from '../../lib/locale';
import type { PolicyCard as PolicyCardType } from '../../types/documents/policySection';

interface PolicyCardProps {
  card: PolicyCardType;
  index: number;
  variant: 'homepage' | 'subpage';
  baseSubUrl: string;
}

export function PolicyCard({ card, index, baseSubUrl, variant }: PolicyCardProps) {
  const { language } = useAppContext();
  const isHomepage = variant === 'homepage';
  const title = getLocalizedText(card.title, language);
  // Format effective date
  const formattedDate = card.effectiveDate
    ? new Date(card.effectiveDate).toLocaleDateString(language === 'am' ? 'am-ET' : 'en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : undefined;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
    >
      <Link
        to={`${baseSubUrl}/${card.slug.current}`}
        className="block bg-card border rounded-xl p-4 md:p-6 hover:shadow-lg transition-shadow"
      >
        <h3 className={`font-semibold ${isHomepage ? 'text-base md:text-lg' : 'text-lg md:text-xl'}`}>
          {title}
        </h3>
        {formattedDate && (
          <p className="text-sm text-muted-foreground mt-1">
            {language === 'am' ? 'ውጤታማ ቀን' : 'Effective'}: {formattedDate}
          </p>
        )}
        <span className="inline-block mt-3 text-primary text-sm font-medium hover:underline">
          {language === 'am' ? 'ያንብቡ' : 'Read Policy'} →
        </span>
      </Link>
    </motion.div>
  );
}