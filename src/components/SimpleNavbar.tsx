import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { siteSettings } from '../contents/siteContents';
import { getImageUrl } from '../lib/image';
import { ThemeDropdown } from './Header/ThemeDropdown';
import { LanguageToggle } from './Header/LanguageToggle';

export function SimpleNavbar() {
  const { language, theme, setTheme, setLanguage } = useAppContext();
  const settings = siteSettings();
  const agencyName = settings?.agencyName || 'Agency';

  // Get logo image
  const logo = settings?.logo;
  const logoUrl = logo ? getImageUrl(logo, { width: 150, quality: 90 }) : null;

  return (
    <nav className="border-b bg-background sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo + Name */}
        <Link to="/" className="flex items-center gap-2 text-xl font-bold hover:opacity-80 transition">
          {logoUrl ? (
            <img 
              src={logoUrl} 
              alt={agencyName} 
              className="h-8 w-auto object-contain"
            />
          ) : (
            <span className="text-primary">✦</span>
          )}
          {agencyName}
        </Link>

        {/* Right Side: Language Toggle + Theme Dropdown + Back to Home */}
        <div className="flex items-center gap-4">
          {/* Language Toggle */}
          <LanguageToggle language={language} setLanguage={setLanguage} />

          {/* Theme Dropdown */}
          <ThemeDropdown theme={theme} setTheme={setTheme} language={language} />

          {/* Back to Home */}
          <Link
            to="/"
            className="text-sm text-muted-foreground hover:text-primary transition"
          >
            {language === 'am' ? 'ወደ መነሻ' : 'Back to Home'}
          </Link>
        </div>
      </div>
    </nav>
  );
}