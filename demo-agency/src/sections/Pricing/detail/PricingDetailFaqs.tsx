import { FaqCard } from '../../Faq/FaqCard';
import { useAppContext } from '../../../contexts/AppContext';
import type { FaqCardItem } from '../../../types/documents/faqSection';

interface PricingDetailFaqsProps {
  faqs: FaqCardItem[];
}

export function PricingDetailFaqs({ faqs }: PricingDetailFaqsProps) {
  const { language } = useAppContext();

  if (!faqs || faqs.length === 0) return null;

  console.log('faqs', faqs);

  return (
    <div className="mb-10">
      <h2 className="text-2xl font-semibold mb-4">
        {language === 'am' ? 'ተደጋጋሚ ጥያቄዎች' : 'Frequently Asked Questions'}
      </h2>
      <div className="max-w-3xl mx-auto space-y-2">
          {faqs.map((card, index) => (
            <FaqCard
              key={card._key}
              card={card}
              index={index}
              variant='homepage'
            />
          ))}
        </div>
    </div>
  );
}