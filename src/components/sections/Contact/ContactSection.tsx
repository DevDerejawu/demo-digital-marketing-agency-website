import { useAppContext } from '../../../context/AppContext';
import { contact } from '../../../contents/siteContents';
import { siteSettings } from '../../../contents/siteContents';
import { getLocalizedText } from '../../../lib/locale';
import { SectionHeader } from '../../common/SectionHeader';
import { FormBuilder } from '../../common/FormBuilder';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import { GoogleMap } from './GoogleMap';

interface ContactSectionProps {
  variant?: 'homepage' | 'subpage';
}

export function ContactSection({ variant = 'homepage' }: ContactSectionProps) {
  const { language } = useAppContext();
  const section = contact();
  const settings = siteSettings();

  if (!section || section.enabled === false) return null;
  if (!section.fields || section.fields.length === 0) return null;

  const isHomepage = variant === 'homepage';
  const sectionPadding = isHomepage ? 'py-12 md:py-16' : 'py-8 md:py-12';

  // Contact info from siteSettings
  const phoneNumbers = settings?.phoneNumbers || [];
  const emailAddresses = settings?.emailAddresses || [];
  const address = settings?.address ? getLocalizedText(settings.address, language) : undefined;
  const city = settings?.city;
  const businessHours = settings?.businessHours ? getLocalizedText(settings.businessHours, language) : undefined;
  const mapLocation = settings?.mapLocation;

  // Check if contact info exists
  const hasContactInfo = emailAddresses.length > 0 || phoneNumbers.length > 0 || address || city || businessHours;
  const hasForm = section.submitButtonLabel && section.formErrorMessage && section.formSuccessMessage;

  const getGridLayout = () => {
    if (hasContactInfo && hasForm) return 'grid-cols-1 lg:grid-cols-5';
    return 'grid-cols-1 max-w-3xl mx-auto';
  };

  const InfoItems = () => (
    <div className="flex flex-wrap gap-6">
      {emailAddresses.length > 0 && (
        <div className="flex items-center gap-3">
          <FaEnvelope className="w-5 h-5 text-primary flex-shrink-0" />
          <div>
            <p className="text-xs text-muted-foreground">{language === 'am' ? 'ኢሜይል' : 'Email'}</p>
            {emailAddresses.map((email, idx) => (
              <a key={idx} href={`mailto:${email}`} className="text-sm hover:text-primary transition block">
                {email}
              </a>
            ))}
          </div>
        </div>
      )}
      {phoneNumbers.length > 0 && (
        <div className="flex items-center gap-3">
          <FaPhone className="w-5 h-5 text-primary flex-shrink-0" />
          <div>
            <p className="text-xs text-muted-foreground">{language === 'am' ? 'ስልክ' : 'Phone'}</p>
            {phoneNumbers.map((phone, idx) => (
              <a key={idx} href={`tel:${phone.replace(/\s/g, '')}`} className="text-sm hover:text-primary transition block">
                {phone}
              </a>
            ))}
          </div>
        </div>
      )}
      {(address || city) && (
        <div className="flex items-start gap-3">
          <FaMapMarkerAlt className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-xs text-muted-foreground">{language === 'am' ? 'አድራሻ' : 'Location'}</p>
            {address && <p className="text-sm">{address}</p>}
            {city && <p className="text-sm text-muted-foreground">{city}</p>}
          </div>
        </div>
      )}
      {businessHours && (
        <div className="flex items-start gap-3">
          <FaClock className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-xs text-muted-foreground">{language === 'am' ? 'የስራ ሰዓት' : 'Working Hours'}</p>
            <p className="text-sm whitespace-pre-line">{businessHours}</p>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <section className={sectionPadding}>
      <div className="container mx-auto px-4">
        <SectionHeader
          title={section.sectionTitle}
          subtitle={section.sectionSubtitle}
          introBody={section.introBody}
          variant={variant}
          className="max-w-3xl mx-auto"
        />

        <div className={`grid ${getGridLayout()} gap-8 mt-8`}>
          {hasContactInfo && (
            <div className={hasContactInfo && hasForm ? 'lg:col-span-2' : 'col-span-1'}>
              <div className="bg-card border rounded-xl p-6">
                <InfoItems />
              </div>
            </div>
          )}
          {hasForm && (
            <div className={hasContactInfo && hasForm ? 'lg:col-span-3' : 'col-span-1'}>
              <FormBuilder
                fields={section.fields}
                submitButtonLabel={section.submitButtonLabel? section.submitButtonLabel:{ en: 'Submit', am: 'ይምረጡ'} }
                formType="From contact fieled form"
              />
            </div>
          )}
        </div>

        {mapLocation && mapLocation.latitude && mapLocation.longitude && mapLocation.googleMapApiKey && (
          <div className="mt-8">
            <GoogleMap 
              latitude={mapLocation.latitude} 
              longitude={mapLocation.longitude} 
              apiKey={mapLocation.googleMapApiKey} 
            />
          </div>
        )}
      </div>
    </section>
  );
}