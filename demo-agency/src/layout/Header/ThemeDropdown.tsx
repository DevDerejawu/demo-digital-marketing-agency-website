import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { type Theme } from './types';

interface ThemeDropdownProps {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  language: 'en' | 'am';
}

import { Crown, Leaf, Moon, Sun } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export const THEMES: {
  value: Theme;
  label: { en: string; am: string };
  icon: LucideIcon;
}[] = [
  {
    value: 'light',
    label: { en: 'Light', am: 'ብርሃን' },
    icon: Sun,
  },
  {
    value: 'dark',
    label: { en: 'Dark', am: 'ጨለማ' },
    icon: Moon,
  },
  {
    value: 'mint',
    label: { en: 'Mint', am: 'ሚንት' },
    icon: Leaf,
  },
  {
    value: 'royal',
    label: { en: 'Royal', am: 'ሮያል' },
    icon: Crown,
  },
];

export function ThemeDropdown({ theme, setTheme, language }: ThemeDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const currentTheme = THEMES.find((t) => t.value === theme) as any;

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="text-sm hover:text-primary cursor-pointer transition flex items-center gap-1"
      >
        <currentTheme.icon size={18}/>
        <svg
          className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full right-0 mt-2 w-40 bg-card border rounded-lg shadow-lg py-2 z-50"
          >
            {THEMES.map((t) => (
              <button
                key={t.value}
                onClick={() => {
                  setTheme(t.value);
                  setIsOpen(false);
                }}
                className={`w-full cursor-pointer text-left px-4 py-2 text-sm hover:bg-muted transition flex items-center gap-2 ${
                  theme === t.value ? 'text-primary font-medium' : ''
                }`}
              >
                <t.icon size={18}/> {language === 'am' ? t.label.am : t.label.en}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}