import {
  // Social Icons (React Icons)
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaTiktok,
  FaTelegram,
  FaWhatsapp,
  FaTwitter,
  FaYoutube,
  FaPhone,
} from 'react-icons/fa';

import {
  // Lucide Icons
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
  Rocket,
  TrendingUp,
  BarChart2,
  MapPin,
  MessageCircle,
  Sliders,
  UserCheck,
  Shield,
  Clock,
  Heart,
  Star,
  CheckCircle,
  Zap,
  type LucideIcon,
} from 'lucide-react';

// ============================================
// TYPES
// ============================================
export type IconCategory = 'social' | 'services' | 'features' | 'howItWorks';

export interface IconStyle {
  icon: LucideIcon | any | null; // LucideIcon or React Icon
  iconBg: string;         // Background for icon container
  cardBg: string;         // Background for card
  border: string;         // Border color
  iconColor: string;      // Icon color
  textColor: string;      // Title/heading color
}

// ============================================
// COLOR STYLES (Reusable)
// ============================================
const COLOR_STYLES = {
  primary: {
    iconBg: 'bg-primary/10',
    cardBg: 'bg-primary/5',
    border: 'border-primary/20',
    iconColor: 'text-primary',
    textColor: 'text-primary',
  },
  success: {
    iconBg: 'bg-green-500/10',
    cardBg: 'bg-green-500/5',
    border: 'border-green-500/20',
    iconColor: 'text-green-600',
    textColor: 'text-green-600',
  },
  warning: {
    iconBg: 'bg-yellow-500/10',
    cardBg: 'bg-yellow-500/5',
    border: 'border-yellow-500/20',
    iconColor: 'text-yellow-600',
    textColor: 'text-yellow-600',
  },
  danger: {
    iconBg: 'bg-red-500/10',
    cardBg: 'bg-red-500/5',
    border: 'border-red-500/20',
    iconColor: 'text-red-600',
    textColor: 'text-red-600',
  },
  info: {
    iconBg: 'bg-cyan-500/10',
    cardBg: 'bg-cyan-500/5',
    border: 'border-cyan-500/20',
    iconColor: 'text-cyan-600',
    textColor: 'text-cyan-600',
  },
  default: {
    iconBg: 'bg-muted',
    cardBg: 'bg-muted/30',
    border: 'border-border',
    iconColor: 'text-foreground',
    textColor: 'text-foreground',
  },
  pink: {
    iconBg: 'bg-pink-500/10',
    cardBg: 'bg-pink-500/5',
    border: 'border-pink-500/20',
    iconColor: 'text-pink-600',
    textColor: 'text-pink-600',
  },
  amber: {
    iconBg: 'bg-amber-500/10',
    cardBg: 'bg-amber-500/5',
    border: 'border-amber-500/20',
    iconColor: 'text-amber-600',
    textColor: 'text-amber-600',
  },
  gold: {
    iconBg: 'bg-yellow-400/10',
    cardBg: 'bg-yellow-400/5',
    border: 'border-yellow-400/20',
    iconColor: 'text-yellow-600',
    textColor: 'text-yellow-600',
  },
};

// ============================================
// ICON MAPS BY CATEGORY
// ============================================
const ICON_MAPS: Record<IconCategory, Record<string, any>> = {
  social: {
    facebook: FaFacebook,
    instagram: FaInstagram,
    linkedin: FaLinkedin,
    tiktok: FaTiktok,
    telegram: FaTelegram,
    whatsapp: FaWhatsapp,
    twitter: FaTwitter,
    youtube: FaYoutube,
    phone: FaPhone,
  },
  services: {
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
  },
  features: {
    'map-pin': MapPin,
    'bar-chart-2': BarChart2,
    'message-circle': MessageCircle,
    'sliders': Sliders,
    'user-check': UserCheck,
    'trending-up': TrendingUp,
    'shield': Shield,
    'clock': Clock,
    'heart': Heart,
    'star': Star,
    'check-circle': CheckCircle,
    'zap': Zap,
    'users': Users,
    'target': Target,
    'compass': Compass,
    'globe': Globe,
  },
  howItWorks: {
    'search': Search,
    'pen-tool': PenTool,
    'rocket': Rocket,
    'trending-up': TrendingUp,
    'users': Users,
    'target': Target,
    'bar-chart-2': BarChart2,
    'briefcase': Briefcase,
    'layout': Layout,
    'share-2': Share2,
    'palette': Palette,
    'camera': Camera,
    'map-pin': MapPin,
    'message-circle': MessageCircle,
    'sliders': Sliders,
    'user-check': UserCheck,
    'shield': Shield,
    'clock': Clock,
    'heart': Heart,
    'star': Star,
    'check-circle': CheckCircle,
    'zap': Zap,
    'compass': Compass,
    'globe': Globe,
    'code': Code,
    'megaphone': Megaphone,
    'chart': ChartNoAxesCombined,
  },
};

// ============================================
// ICON → COLOR MAPPING (Complete)
// ============================================
const ICON_COLOR_MAP: Record<string, keyof typeof COLOR_STYLES> = {
  // ==========================================
  // SERVICES
  // ==========================================
  'share-2': 'primary',
  'search': 'primary',
  'layout': 'info',
  'target': 'success',
  'pen-tool': 'warning',
  'camera': 'primary',
  'compass': 'info',
  'code': 'info',
  'megaphone': 'warning',
  'palette': 'warning',
  'chart': 'success',
  'globe': 'primary',
  'users': 'primary',
  'briefcase': 'default',

  // ==========================================
  // FEATURES
  // ==========================================
  'map-pin': 'danger',
  'bar-chart-2': 'success',
  'message-circle': 'primary',
  'sliders': 'default',
  'user-check': 'success',
  'trending-up': 'success',
  'shield': 'primary',
  'clock': 'amber',
  'heart': 'pink',
  'star': 'gold',
  'check-circle': 'success',
  'zap': 'warning',

  // ==========================================
  // HOW IT WORKS
  // ==========================================
  'rocket': 'danger',

  // ==========================================
  // SOCIAL PLATFORMS
  // ==========================================
  'facebook': 'primary',
  'instagram': 'pink',
  'linkedin': 'primary',
  'tiktok': 'default',
  'telegram': 'primary',
  'whatsapp': 'success',
  'twitter': 'info',
  'youtube': 'danger',
  'phone': 'default',

  // // ==========================================
  // // ADDITIONAL LUCIDE ICONS
  // // ==========================================
  // 'map-pin': 'danger',
  // 'message-circle': 'primary',
  // 'sliders': 'default',
  // 'user-check': 'success',
  // 'shield': 'primary',
  // // 'clock': 'amber',
  // 'heart': 'pink',
  // 'star': 'gold',
  // 'check-circle': 'success',
  // 'zap': 'warning',
  // 'compass': 'info',
  // 'globe': 'primary',
  // 'code': 'info',
  // 'megaphone': 'warning',
  // 'chart': 'success',
};

// ============================================
// MAIN GETTER FUNCTION
// ============================================
export function getIconStyle(
  iconName: string | undefined,
  category: IconCategory 
): IconStyle {
  

  // 1. Get icon from category map
  const icon = iconName? ICON_MAPS[category]?.[iconName] : null;

  // 2. Get color key (with fallback)
  const colorKey = iconName? ICON_COLOR_MAP[iconName] : 'default'; 


  // 3. Get styles from color key
  const styles = COLOR_STYLES[colorKey?? 'default'];

  return {
    icon,
    iconBg: styles.iconBg,
    cardBg: styles.cardBg,
    border: styles.border,
    iconColor: styles.iconColor,
    textColor: styles.textColor,
  };
}