import { PortableText } from '@portabletext/react';
import { useAppContext } from '../../context/AppContext';
import { getLocalizedText } from '../../lib/locale';
import type { LocaleString, LocaleText, LocaleBlockContent } from '../../types/locale';

// Portable Text components for styling
const portableTextComponents = {
  block: {
    normal: ({ children }: any) => (
      <p className="text-base leading-relaxed text-muted-foreground">{children}</p>
    ),
  },
  list: {
    bullet: ({ children }: any) => (
      <ul className="list-disc pl-6 mb-4 space-y-1 text-muted-foreground">{children}</ul>
    ),
    number: ({ children }: any) => (
      <ol className="list-decimal pl-6 mb-4 space-y-1 text-muted-foreground">{children}</ol>
    ),
  },
  marks: {
    strong: ({ children }: any) => <strong className="font-semibold">{children}</strong>,
    em: ({ children }: any) => <em className="italic">{children}</em>,
  },
};

interface SectionHeaderProps {
  title: LocaleString;
  subtitle?: LocaleText;
  introBody?: LocaleBlockContent;
  variant?: 'homepage' | 'subpage';
  className?: string;
}

export function SectionHeader({
  title,
  subtitle,
  introBody,
  variant = 'homepage',
  className = '',
}: SectionHeaderProps) {
  const { language } = useAppContext();
  const isHomepage = variant === 'homepage';

  
  const titleText = getLocalizedText(title, language);
  const subtitleText = subtitle ? getLocalizedText(subtitle, language) : undefined;
  const introBodyBlocks = introBody
    ? language === 'am' && introBody.am
      ? introBody.am
      : introBody.en
    : undefined;

  return (
    <div className={`text-center max-w-3xl mx-auto mb-8 ${isHomepage ? '' : 'mb-12'} ${className}`}>
    
      <h2
        className={`font-bold mb-2 ${isHomepage ? 'text-2xl md:text-3xl' : 'text-3xl md:text-4xl'}`}
      >
        {titleText}
      </h2>

      {/* Subtitle */}
      {subtitleText && (
        <p className={`text-muted-foreground ${isHomepage ? 'text-sm' : 'text-base'} mb-4`}>
          {subtitleText}
        </p>
      )}

      {/* Intro Body (Rich Text) */}
      {introBodyBlocks && (
        <div className={`text-muted-foreground ${isHomepage ? 'text-sm' : 'text-base'} [&_p]:mb-2`}>
          <PortableText value={introBodyBlocks} components={portableTextComponents} />
        </div>
      )}
    </div>
  );
}