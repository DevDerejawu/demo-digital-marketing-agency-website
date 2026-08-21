import { useAppContext } from '../../../contexts/AppContext';
import { getLocalizedText } from '../../../lib/locale';
import { FaCheck } from 'react-icons/fa';
import type { LocaleString } from '../../../types/locale';

interface PricingDetailFeaturesProps {
  features: LocaleString[];
}

export function PricingDetailFeatures({ features }: PricingDetailFeaturesProps) {
  const { language } = useAppContext();

  if (!features || features.length === 0) return null;

  return (
    <div className="mb-10">
      <h2 className="text-2xl font-semibold mb-4">
        {language === 'am' ? 'ባህሪዎች' : 'Features'}
      </h2>
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {features.map((feature, idx) => (
          <li key={idx} className="flex items-start gap-2 text-muted-foreground">
            <FaCheck className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <span>{getLocalizedText(feature, language)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}