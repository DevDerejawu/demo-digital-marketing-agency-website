import { useAppContext } from '../../../contexts/AppContext';
import { usePackageFormPopupContext } from '../../../contexts/PackageFormPopup';
import type { PricingCard } from '../../../types/documents/pricingSection';
import type { ReturnedLinkType } from '../../../lib/linkResolver';
import PackageFormPopup from '../../../shared/FormBuilder/PackageFormPopup';
import { PricingCardActions } from '../PricingCardActions';


interface PricingDetailCtaProps {
  card: PricingCard;
  resolvedCtaMode: "popup-form" | "cta-link";
  resolvedCtaLink: ReturnedLinkType | null;
}

export function PricingDetailCta({card, resolvedCtaMode, resolvedCtaLink }: PricingDetailCtaProps) {
  const { language } = useAppContext();
  const {setIsPopupOpen, setPopupFields, setSelectedPackage, setPopupButtonLabel} = usePackageFormPopupContext();

  const handleOpenPopup = () => {
    setPopupFields(card.popupFormFields || []);
    setSelectedPackage(card);
    setPopupButtonLabel(card.popupButtonLabel || null);
    setIsPopupOpen(true);
    // Prevent body scroll
    document.body.style.overflow = "hidden";
  };

  return (
    <div className="bg-muted/50 rounded-xl p-6 md:p-8 text-center">
      <h3 className="text-xl font-semibold mb-2">
        {language === 'am' ? 'ይህንን ፓኬጅ ለመጀመር ዝግጁ ነዎት?' : 'Ready to get started with this package?'}
      </h3>
      <p className="text-muted-foreground mb-4">
        {language === 'am' ? 'ዛሬ ከኛ ጋር ይገናኙ እና ንግድዎን ወደ ቀጣይ ደረጃ እንውሰድ' : 'Contact us today and let\'s take your business to the next level'}
      </p>

     <PricingCardActions
        card={card}
        resolvedCtaMode={resolvedCtaMode}
        resolvedCtaLink={resolvedCtaLink}
        isInDetailPage
        href="/"
        onDetailClick={handleOpenPopup}
     />
     <PackageFormPopup />
    </div>
  );
}