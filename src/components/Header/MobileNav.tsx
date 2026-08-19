import { motion, AnimatePresence } from 'framer-motion';
import { NavLink } from './NavLink';
import { type ReturnedLinkType } from '../../utils/linkResolver';
import type { Theme } from './types';
import { THEMES } from './ThemeDropdown';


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


export function MobileNav({
  isOpen,
  navItems,
  theme,
  setTheme,
  language,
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
            {/* Theme options - at the top, spanning full width */}
            <div className="grid grid-cols-2 gap-2">
              {THEMES.map((t) => (
               <div 
               key={t.value}
                  onClick={() => {
                    setTheme(t.value);
                    onClose();
                  }}
                  className={`px-3 py-2 flex items-center gap-2 text-sm rounded cursor-pointer border transition ${
                    theme === t.value
                      ? 'bg-primary text-primary-foreground cursor-pointer border-primary'
                      : 'hover:bg-muted'
                  }`}
               >
                {<t.icon size={18}/>}
                 <button
                  
                >
                   {language === 'am' ? t.label.am : t.label.en}
                </button>
               </div>
              ))}
            </div>

            {/* Separator */}
            <div className="border-t my-2" />

            {/* Nav links - 2 columns */}
            <div className="grid grid-cols-2 gap-1">
              {/* Home */}
              <NavLink
                item={{ href: '/', label: { en: homeLabel, am: homeLabel }, isAnchor: false, priority: 0 }}
                label={homeLabel}
                onClick={onClose}  // ← Close menu on click
                className="py-2 px-2 hover:bg-muted rounded transition"
              />

              {/* All nav items */}
              {navItems.map((item) => (
                <NavLink
                  key={item.href}
                  item={item}
                  label={language === 'am' ? item.label.am ?? item.label.en : item.label.en}
                  onClick={onClose}  // ← Close menu on click
                  className="py-2 px-2 hover:bg-muted rounded transition"
                />
              ))}
            </div>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}