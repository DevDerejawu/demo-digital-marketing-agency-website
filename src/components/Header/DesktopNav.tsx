import { NavLink } from './NavLink';
import { MoreDropdown } from './MoreDropdown';
import { ThemeDropdown } from './ThemeDropdown';
import { LanguageToggle } from './LanguageToggle';
import { type ReturnedLinkType } from '../../utils/linkResolver';
import type { Theme } from './types';

interface DesktopNavProps {
  mainNavItems: ReturnedLinkType[];
  dropdownItems: ReturnedLinkType[];
  theme: Theme;
  setTheme: (theme: Theme) => void;
  language: 'en' | 'am';
  setLanguage: (language: 'en' | 'am') => void;
  homeLabel: string;
}

export function DesktopNav({
  mainNavItems,
  dropdownItems,
  theme,
  setTheme,
  language,
  setLanguage,
  homeLabel,
}: DesktopNavProps) {

  return (
    <nav className="hidden md:flex items-center gap-6">
      {/* Home */}
      <NavLink
        item={{ href: '/', label: { en: homeLabel, am: homeLabel }, isAnchor: false, priority: 0 }}
        label={homeLabel}
      />

      {/* Main Nav Items */}
      {mainNavItems.map((item) => (
        <NavLink
          key={item.href}
          item={item}
          label={language === 'am' ? item.label.am || item.label.en : item.label.en}
        />
      ))}

      {/* More Dropdown */}
      {dropdownItems.length > 0 && (
        <MoreDropdown items={dropdownItems} language={language} />
      )}

      {/* Separator */}
      <div className="w-px h-6 bg-border" />

      {/* Theme Dropdown */}
      <ThemeDropdown theme={theme} setTheme={setTheme} language={language} />

      {/* Language Toggle */}
      <LanguageToggle language={language} setLanguage={setLanguage} />
    </nav>
  );
}