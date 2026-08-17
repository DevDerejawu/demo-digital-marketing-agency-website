import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { Theme, Language } from '../components/Header'
interface AppContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  language: Language;
  setLanguage: (language: Language) => void;
}
const AppContext = createContext<AppContextType | undefined>(undefined);
export function AppProvider({ children }: { children: ReactNode }) {
  // Initialize from localStorage
  const [theme, setTheme] = useState<Theme>(() => {
    return (localStorage.getItem('theme') as Theme) || 'light';
  });

  const [language, setLanguage] = useState<Language>(() => {
    return (localStorage.getItem('language') as Language) || 'en';
  });

  // Persist theme changes
  useEffect(() => {
    const html = document.documentElement;
    html.classList.remove('dark', 'mint', 'royal');
    if (theme !== 'light') {
      html.classList.add(theme);
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Persist language changes
  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  return (
    <AppContext.Provider value={{ theme, setTheme, language, setLanguage }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
}