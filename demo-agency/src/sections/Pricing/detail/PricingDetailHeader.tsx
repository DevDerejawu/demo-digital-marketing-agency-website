import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../../contexts/AppContext';
import { FaArrowLeft } from 'react-icons/fa';

interface PricingDetailHeaderProps {
  name: string;
  description?: string;
  formattedPrice: string;
  billingLabel: string;
  isRecommended: boolean
}

export function PricingDetailHeader({
  name,
  description,
  formattedPrice,
  billingLabel,
  isRecommended
}: PricingDetailHeaderProps) {
  const { language } = useAppContext();
  const navigate = useNavigate();
  const handleBack = () => {
    // If the user has history in our app, go back. Otherwise, send to home.
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/");
    }
  };

  return (
    <div className="mb-8">
      {/* Back button */}
      <button
        onClick={handleBack }
        className="text-primary hover:underline mb-6 inline-flex items-center gap-2"
      >
        <FaArrowLeft className="w-4 h-4" />
        {language === 'am' ? 'ተመለስ' : 'Back to Pricing'}
      </button>

      {/* Recommended badge */}
      {isRecommended && (
        <span className="inline-block bg-primary text-primary-foreground text-xs font-medium px-3 py-1 rounded-full mb-3">
          {language === 'am' ? 'በጣም ተወዳጅ' : 'Most Popular'}
        </span>
      )}

      <h1 className="text-3xl md:text-4xl font-bold mb-2">{name}</h1>

      {description && (
        <p className="text-lg text-muted-foreground">{description}</p>
      )}

      {/* Price */}
      <div className="mt-4">
        <span className="text-4xl md:text-5xl font-bold">{formattedPrice}</span>
        <span className="text-muted-foreground ml-2">{billingLabel}</span>
      </div>
    </div>
  );
}