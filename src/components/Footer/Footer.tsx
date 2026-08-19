import { useAppContext } from '../../context/AppContext';
import { siteSettings } from '../../contents/siteContents';
import { getLocalizedText } from '../../lib/locale';
import { getNavLinks } from '../../utils/linkResolver';
import { FooterBrand } from './FooterBrand';
import { FooterContact } from './FooterContact';
import { FooterHours } from './FooterHours';
import { FooterSocial } from './FooterSocial';
import { FooterNav } from './FooterNav';
import { FooterBottom } from './FooterBottom';
import { footer } from 'framer-motion/client';

export function Footer() {
  const { language } = useAppContext();
  const settings = siteSettings();
  const navLinks = getNavLinks();

  if (!settings) return null;

  const agencyName = settings.agencyName || 'Agency';
  const legalName = settings.legalName;
  const tagline = settings.tagline ? getLocalizedText(settings.tagline, language) : undefined;
  const phoneNumbers = settings.phoneNumbers || [];
  const emailAddresses = settings.emailAddresses || [];
  const address = settings.address ? getLocalizedText(settings.address, language) : undefined;
  const city = settings.city;
  const businessHours = settings.businessHours ? getLocalizedText(settings.businessHours, language) : undefined;
  const socialLinks = settings.socialLinks || [];
  const tinNumber = settings.tinNumber;
  const businessLicenseNumber = settings.businessLicenseNumber;
  const licensedBy = settings.licensedBy ? getLocalizedText(settings.licensedBy, language) : undefined;

  // Filter nav links for footer (exclude Home, show only sections)
  const footerNavLinks = navLinks.filter((item) => item.href !== '/');

  const classes = footerNavLinks.length >= 6 ? 'col-span-2' :  'sm:col-span-1';
  const contClasses = footerNavLinks.length >= 6 ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8":"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8";

  return (
    <footer className="bg-muted/50 border-t mt-auto">
      <div className="container mx-auto px-4 pt-12 md:pt-16">
        <div className={contClasses}>
          {/* Brand - 1 column */}
          <FooterBrand
            agencyName={agencyName}
            legalName={legalName}
            tagline={tagline}
            tinNumber={tinNumber}
            businessLicenseNumber={businessLicenseNumber}
            licensedBy={licensedBy}
          />

          {/* Quick Links - 2 columns */}
          {footerNavLinks.length > 0 && (
            <div className={classes}>
              <FooterNav navLinks={footerNavLinks} />
            </div>
          )}

          {/* Contact - 1 column */}
          <FooterContact
            phoneNumbers={phoneNumbers}
            emailAddresses={emailAddresses}
            address={address}
            city={city}
          />

          {/* Hours + Social - 1 column */}
          <div className="space-y-4">
            <FooterHours businessHours={businessHours} />
            <FooterSocial socialLinks={socialLinks} />
          </div>
        </div>

        {/* Bottom Bar */}
        <FooterBottom agencyName={agencyName} />
      </div>
    </footer>
  );
}