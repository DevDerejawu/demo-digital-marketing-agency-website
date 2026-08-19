import {type Language } from './types';

interface LanguageToggleProps {
  language: Language;
  setLanguage: (language: Language) => void;
}

const LANGUAGES: { value: Language; label: string }[] = [
  { value: 'en', label: 'EN' },
  { value: 'am', label: 'አማ' },
];

export function LanguageToggle({ language, setLanguage }: LanguageToggleProps) {
  return (
    <div className="flex gap-1 border rounded-lg p-0.5">
      {LANGUAGES.map((lang) => (
        <button
          key={lang.value}
          onClick={() => setLanguage(lang.value)}
          className={`px-2 py-1 text-xs cursor-pointer rounded transition ${
            language === lang.value
              ? 'bg-primary cursor-pointer text-primary-foreground'
              : 'hover:bg-muted'
          }`}
        >
          {lang.label}
        </button>
      ))}
    </div>
  );
}