import { motion } from 'framer-motion';
import { useAppContext } from '../../contexts/AppContext';
import { getCtaLink } from '../../lib/linkResolver';
import type { PricingCard as PricingCardType } from '../../types/documents/pricingSection';
import { PricingCardHeader } from './PricingCardHeader';
import { PricingCardFeatures } from './PricingCardFeatures';
import { PricingCardActions } from './PricingCardActions';
import type { CtaLink } from '../../types/cta';
import { TEXT_CARD_STYLES } from '../../lib/textCardStyles';



interface PricingCardProps {
  card: PricingCardType;
  index: number;
  variant: 'homepage' | 'subpage';
  defaultCtaMode: 'popup-form' | 'cta-link';
  defaultCtaLink: CtaLink | null;
  subBaseUrl: string;
}

export function PricingCard({
  card,
  index,
  variant,
  defaultCtaMode,
  defaultCtaLink ,
  subBaseUrl,
}: PricingCardProps) {
  const { language } = useAppContext();
  const isHomepage = variant === 'homepage';
  const isRecommended = card.isRecommended || false;

  // Resolve CTA configuration
  const resolvedCtaMode = card.ctaMode || defaultCtaMode;
  const resolvedCtaLink = card.ctaLink || defaultCtaLink;

  // Resolve CTA link for display
  const ctaLink = resolvedCtaMode === 'cta-link' && resolvedCtaLink
    ? getCtaLink(resolvedCtaLink)
    : null;



  // Price formatting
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

  const textStyles = TEXT_CARD_STYLES['pricing'];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className={` ${isRecommended? "":textStyles.cardBg} ${ isRecommended? "":textStyles.border} group bg-card border rounded-xl p-6 hover:shadow-lg transition-shadow relative flex flex-col ${
        isRecommended ? 'border-green-500 border-4 shadow-lg' : ''
      } ${isHomepage ? '' : 'p-8'}`}
    >
      {/* Header: Badge, Name, Description, Price */}
      <PricingCardHeader
        card={card}
        formattedPrice={formatPrice()}
        billingLabel={getBillingLabel()}
        isRecommended={isRecommended}
      />

      {/* Features List */}
      <PricingCardFeatures card={card} />

      {/* Actions: Primary CTA + Detail Page (row) */}
      <PricingCardActions
        card={card}
        resolvedCtaMode={resolvedCtaMode}
        resolvedCtaLink={ctaLink}
        href = {subBaseUrl +"/"+ card.detailPage?.slug?.current}
      />
    </motion.div>
  );
}