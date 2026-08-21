import { getLocalizedText } from '../../lib/locale';
import { useAppContext } from '../../contexts/AppContext';
import type { PricingCard } from '../../types/documents/pricingSection';

interface PricingCardFeaturesProps {
  card: PricingCard;
}

export function PricingCardFeatures({ card }: PricingCardFeaturesProps) {
  const { language } = useAppContext();

  if (!card.features || card.features.length === 0) return null;

  return (
    <ul className="space-y-2 mb-6 flex-1">
      {card.features.map((feature, idx) => (
        <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
          <span className="text-primary mt-0.5">✓</span>
          {getLocalizedText(feature, language)}
        </li>
      ))}
    </ul>
  );
}