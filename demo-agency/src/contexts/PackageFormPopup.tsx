import {useState, createContext, useContext, type ReactNode} from 'react';
import type { FormField } from '../types/form';
import type { PricingCard } from '../types/documents/pricingSection';
import type { LocaleString } from '../types/locale';
export type PackageFormPopupContextType = {
  isPopupOpen: boolean;
  setIsPopupOpen: (open: boolean) => void;
  popupFields: FormField[];
  setPopupFields: (fields: FormField[]) => void;
  selectedPackage: PricingCard | null;
  setSelectedPackage: (card: PricingCard | null) => void;
  popupButtonLabel: LocaleString | null;
  setPopupButtonLabel: (label: LocaleString | null) => void;
};

const PackageFormPopupContext = createContext<PackageFormPopupContextType | undefined>(undefined);

export function PackageFormPopupProvider({children}: {children:ReactNode}) {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [popupFields, setPopupFields] = useState<FormField[]>([]);
  const [selectedPackage, setSelectedPackage] = useState<PricingCard | null>(null);
  const [popupButtonLabel, setPopupButtonLabel] = useState<LocaleString | null>(null);
  return (
    <PackageFormPopupContext.Provider
      value={{isPopupOpen, setIsPopupOpen, popupFields, setPopupFields, selectedPackage, setSelectedPackage, popupButtonLabel, setPopupButtonLabel}}
    >{children}</PackageFormPopupContext.Provider>
  );
}

export function usePackageFormPopupContext() {
  const context = useContext(PackageFormPopupContext);
  if (!context) {
    throw new Error('usePackageFormPopupContext must be used within a PackageFormPopupProvider');
  }
  return context;
}
