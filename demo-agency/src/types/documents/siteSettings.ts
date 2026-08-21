import type { ImageWithFallback } from '../image';
import type{ LocaleString, LocaleText } from '../locale';
import type { Seo } from '../seo';
export type SocialLink = {
  platform: 'facebook' | 'instagram' | 'linkedin' | 'tiktok' | 'telegram' | 'whatsapp' | 'twitter' | 'youtube';
  url: string;
};

export type SiteSettings = {
  _id: 'siteSettings';
  _type: 'siteSettings';
  agencyName: string;
  legalName?: string;
  tagline?: LocaleString;
  foundedYear?: number;
  logo?:ImageWithFallback
  areasServed?: string[];
  phoneNumbers: string[];
  emailAddresses?: string[];
  address?: LocaleText;
  city?: string;
  enableChat?: boolean;
  businessHours?: LocaleText;
  mapLocation?: {
    latitude: number;
    longitude: number;
    googleMapApiKey: string;
  };
  socialLinks?: SocialLink[];
  tinNumber?: string;
  businessLicenseNumber?: string;
  licensedBy?: LocaleString;
  seo?: Seo;
};