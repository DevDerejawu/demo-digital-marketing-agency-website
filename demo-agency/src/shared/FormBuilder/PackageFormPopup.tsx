import { usePackageFormPopupContext } from "../../contexts/PackageFormPopup";
import { useAppContext } from "../../contexts/AppContext";
import { getLocalizedText } from "../../lib/locale";
import { X } from "lucide-react";
import { FormBuilder } from "./FormBuilder";
import { pricingSection } from "../../contents/siteContents";

const PackageFormPopup = () => {
const {isPopupOpen, popupFields, setIsPopupOpen, setPopupFields,setSelectedPackage, setPopupButtonLabel,  selectedPackage, popupButtonLabel, } = usePackageFormPopupContext();
const {language} = useAppContext();
const section = pricingSection();
if(!section)return null;
  
  
    // Handle pop-up close
    const handleClosePopup = () => {
      setIsPopupOpen(false);
      setPopupFields([]);
      setSelectedPackage(null);
      setPopupButtonLabel(null);
      document.body.style.overflow = 'auto';
    };
  
    // Resolve button label for pop-up
    const getPopupButtonLabel = () => {
      const resolvedLabel = popupButtonLabel || section.defaultPopupButtonLabel;
      return resolvedLabel ? getLocalizedText(resolvedLabel, language) : (language === 'am' ? 'አሁን ይጀምሩ' : 'Get Started');
    };
  
  return (
    <div>
       {isPopupOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={handleClosePopup}
        >
          <div
            className="bg-background rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto relative shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={handleClosePopup}
              className="absolute cursor-pointer top-4 right-4 p-1 rounded-full hover:bg-muted transition z-10"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Pop-up Content */}
            <div className="p-6 md:p-8">
              {/* Package Name */}
              {selectedPackage && (
                <h3 className="text-2xl font-bold mb-1 pr-8">
                  {getLocalizedText(selectedPackage.name, language)}
                </h3>
              )}
              {selectedPackage?.description && (
                <p className="text-muted-foreground text-sm mb-4">
                  {getLocalizedText(selectedPackage.description, language)}
                </p>
              )}

              {/* Form */}
              {((popupFields.length > 0) || section.defaultPopupFormFields.length>0) ? (
                <FormBuilder
                  fields={popupFields.length > 0 ? popupFields : section.defaultPopupFormFields}
                  submitButtonLabel={{
                    en: getPopupButtonLabel(),
                    am: getPopupButtonLabel(),
                  }}
                  formType={`Pricing Inquiry - ${selectedPackage ? getLocalizedText(selectedPackage.name, language) : ''}`}
                />
              ) : (
                <p className="text-muted-foreground text-center py-8">
                  {language === 'am' ? 'ምንም የቅጽ መስኮች አልተዘጋጁም' : 'No form fields configured'}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
        
    </div>
  )
}

export default PackageFormPopup