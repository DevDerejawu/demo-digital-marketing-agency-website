import {
  // ... existing imports
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaTiktok,
  FaTelegram,
  FaWhatsapp,
  FaTwitter,
  FaYoutube,
} from 'react-icons/fa';
import {
  Share2,
  Search,
  Layout,
  Target,
  PenTool,
  Camera,
  Compass,
  Code,
  Megaphone,
  Palette,
  ChartNoAxesCombined,
  Globe,
  Users,
  Briefcase,
  type LucideIcon,
} from 'lucide-react';

// Map Sanity icon names to Lucide components
export const ICON_MAP: Record<string, LucideIcon> = {
  'share-2': Share2,
  'search': Search,
  'layout': Layout,
  'target': Target,
  'pen-tool': PenTool,
  'camera': Camera,
  'compass': Compass,
  'code': Code,
  'megaphone': Megaphone,
  'palette': Palette,
  'chart': ChartNoAxesCombined,
  'globe': Globe,
  'users': Users,
  'briefcase': Briefcase,
};





// Social platform icon mapping
export const SOCIAL_ICON_MAP: Record<string, any> = {
  facebook: FaFacebook,
  instagram: FaInstagram,
  linkedin: FaLinkedin,
  tiktok: FaTiktok,
  telegram: FaTelegram,
  whatsapp: FaWhatsapp,
  twitter: FaTwitter,
  youtube: FaYoutube,
};

export function getIcon(iconName?: string): LucideIcon | null {
  if (!iconName) return null;
  if(ICON_MAP[iconName]){
    return ICON_MAP[iconName]
  }else if(SOCIAL_ICON_MAP[iconName]){
    return SOCIAL_ICON_MAP[iconName]
  }
  return null;
}
