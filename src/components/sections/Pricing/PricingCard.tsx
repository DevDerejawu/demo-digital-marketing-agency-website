import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { getLocalizedText } from '../../../lib/locale';
import { useAppContext } from '../../../context/AppContext';
import { getCtaLink } from '../../../utils/linkResolver';
import type { PricingCard as PricingCardType } from '../../../types/documents/pricingSection';

interface PricingCardProps {
  card: PricingCardType;
  index: number;
  variant: 'homepage' | 'subpage';
}

export function PricingCard({ card, index, variant }: PricingCardProps) {
  const { language } = useAppContext();
  
  const name = getLocalizedText(card.name, language);
  const description = card.description ? getLocalizedText(card.description, language) : undefined;
  const isRecommended = card.isRecommended || false;
  
  const price = card.price;
  const amount = price?.amount || 0;
  const currency = price?.currency || 'ETB';
  const billingPeriod = price?.billingPeriod || 'monthly';
  
  const formatPrice = () => {
    const formattedAmount = new Intl.NumberFormat().format(amount);
    return `${currency} ${formattedAmount}`;
  };

  const getBillingLabel = () => {
    const labels: Record<string, { en: string; am: string }> = {
      'one-time': { en: 'One-time', am: 'አንድ ጊዜ' },
      'monthly': { en: '/month', am: '/ወር' },
      'yearly': { en: '/year', am: '/አመት' },
    };
    const label = labels[billingPeriod];
    return label ? (language === 'am' ? label.am : label.en) : '';
  };

  // ✅ Correct - only pass the cta
  const ctaLink = card.cta ? getCtaLink(card.cta) : null;

  const isHomepage = variant === 'homepage';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className={`group bg-card border rounded-xl p-6 hover:shadow-lg transition-shadow relative ${
        isRecommended ? 'border-primary shadow-lg' : ''
      } ${isHomepage ? '' : 'p-8'}`}
    >
      {isRecommended && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-medium px-4 py-1 rounded-full">
          {language === 'am' ? 'በጣም ተወዳጅ' : 'Most Popular'}
        </div>
      )}

      <h3 className={`font-semibold text-center ${isHomepage ? 'text-xl' : 'text-2xl'} mb-2`}>
        {name}
      </h3>

      {description && (
        <p className="text-muted-foreground text-sm text-center mb-4">
          {description}
        </p>
      )}

      <div className="text-center mb-4">
        <span className={`font-bold ${isHomepage ? 'text-3xl' : 'text-4xl'}`}>
          {formatPrice()}
        </span>
        <span className="text-muted-foreground text-sm">
          {getBillingLabel()}
        </span>
      </div>

      {card.features && card.features.length > 0 && (
        <ul className="space-y-2 mb-6">
          {card.features.map((feature, idx) => (
            <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
              <span className="text-primary mt-0.5">✓</span>
              {getLocalizedText(feature, language)}
            </li>
          ))}
        </ul>
      )}

      {ctaLink && (
        <Link
          to={ctaLink.href}
          className={`block text-center px-6 py-3 rounded-lg font-medium transition ${
            isRecommended
              ? 'bg-primary text-primary-foreground hover:opacity-90'
              : 'bg-muted hover:bg-muted/80'
          }`}
          {...(card.cta?.linkType === 'external' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {language === 'am' ? ctaLink.label?.am || ctaLink.label?.en : ctaLink.label?.en}
        </Link>
      )}
    </motion.div>
  );
}