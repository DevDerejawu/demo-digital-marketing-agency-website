import { useState } from "react";
import { useAppContext } from "../../context/AppContext";
import { getNavLinks } from "../../utils/linkResolver";
import { siteSettings } from "../../contents/siteContents";
import { Logo } from "./Logo";
import { DesktopNav } from "./DesktopNav";
import { MobileNav } from "./MobileNav";
import { LanguageToggle } from "./LanguageToggle";

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, theme, setTheme, setLanguage } = useAppContext();

  const settings = siteSettings();
  const agencyName = settings?.agencyName || "Agency";

  // Get all nav links
  const allNavLinks = getNavLinks();

  // Split into main nav (priority <= 3) and dropdown (priority > 3)
  const mainNavItems = allNavLinks.filter((item) => (item.priority ?? 10) <= 3);
  const dropdownItems = allNavLinks.filter((item) => (item.priority ?? 10) > 3);

  const homeLabel = language === "am" ? "መነሻ" : "Home";

  return (
    <header className="border-b bg-background sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Logo agencyName={agencyName} />

        {/* Mobile: Language toggle on left, hamburger on right */}
        <div className="md:hidden flex items-center gap-3">
          <LanguageToggle language={language} setLanguage={setLanguage} />

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 cursor-pointer hover:bg-muted rounded-lg transition"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Desktop Navigation */}
        <DesktopNav
          mainNavItems={mainNavItems}
          dropdownItems={dropdownItems}
          theme={theme}
          setTheme={setTheme}
          language={language}
          setLanguage={setLanguage}
          homeLabel={homeLabel}
        />
      </div>

      {/* Mobile Navigation */}
      <MobileNav
        isOpen={isMobileMenuOpen}
        navItems={allNavLinks}
        theme={theme}
        setTheme={setTheme}
        language={language}
        setLanguage={setLanguage}
        homeLabel={homeLabel}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </header>
  );
}
