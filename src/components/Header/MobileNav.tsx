import { motion, AnimatePresence } from 'framer-motion';
import { NavLink } from './NavLink';
import { LanguageToggle } from './LanguageToggle';
import { type ReturnedLinkType } from '../../utils/linkResolver';
import type { Theme } from './types';

interface MobileNavProps {
  isOpen: boolean;
  navItems: ReturnedLinkType[];
  theme: string;
  setTheme: (theme: Theme) => void;
  language: 'en' | 'am';
  setLanguage: (language: 'en' | 'am') => void;
  homeLabel: string;
  onClose: () => void;
}

const THEMES = [
  { value: 'light' as const, label: { en: 'Light', am: 'ብርሃን' }, icon: '☀️' },
  { value: 'dark' as const, label: { en: 'Dark', am: 'ጨለማ' }, icon: '🌙' },
  { value: 'mint' as const, label: { en: 'Mint', am: 'ሚንት' }, icon: '🌿' },
  { value: 'royal' as const, label: { en: 'Royal', am: 'ሮያል' }, icon: '👑' },
];

export function MobileNav({
  isOpen,
  navItems,
  theme,
  setTheme,
  language,
  setLanguage,
  homeLabel,
  onClose,
}: MobileNavProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.nav
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.2 }}
          className="md:hidden border-t bg-background"
        >
          <div className="container mx-auto px-4 py-4 flex flex-col gap-3">
            {/* Home */}
            <NavLink
              item={{ href: '/', label: { en: homeLabel, am: homeLabel }, isAnchor: false, priority: 0 }}
              label={homeLabel}
              className="py-1"
            />

            {/* All nav items */}
            {navItems.map((item) => (
              <NavLink
                key={item.href}
                item={item}
                label={language === 'am' ? item.label.am || item.label.en : item.label.en}
                className="py-1"
              />
            ))}

            {/* Separator */}
            <div className="border-t my-2" />

            {/* Theme options */}
            <div className="flex gap-2 flex-wrap">
              {THEMES.map((t) => (
                <button
                  key={t.value}
                  onClick={() => {
                    setTheme(t.value);
                    onClose();
                  }}
                  className={`px-3 py-1 text-sm rounded border transition ${
                    theme === t.value
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'hover:bg-muted'
                  }`}
                >
                  {t.icon} {language === 'am' ? t.label.am : t.label.en}
                </button>
              ))}
            </div>

            {/* Language toggle */}
            <div className="flex gap-2">
              <LanguageToggle language={language} setLanguage={setLanguage} />
            </div>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}