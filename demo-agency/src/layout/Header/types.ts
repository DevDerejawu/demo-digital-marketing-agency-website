
export type Theme = 'light' | 'dark' | 'mint' | 'royal';
export type Language = 'en' | 'am';

export interface HeaderProps {
  agencyName: string;
  navItems: NavItem[];
  theme: Theme;
  setTheme: (theme: Theme) => void;
  language: Language;
  setLanguage: (language: Language) => void;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;
}

export interface NavItem {
  type: string;
  label: string;
  href: string;
  isAnchor: boolean;
  priority?: number;
}