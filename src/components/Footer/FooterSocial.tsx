import { useAppContext } from '../../context/AppContext';
import { getIcon } from '../../lib/icons';

interface FooterSocialProps {
  socialLinks: Array<{ platform: string; url: string }>;
}

export function FooterSocial({ socialLinks }: FooterSocialProps) {
  const { language } = useAppContext();

  return (
    <div>
      <h4 className="font-semibold mb-3">
        {language === 'am' ? 'ማህበራዊ ሚዲያ' : 'Follow Us'}
      </h4>
      {socialLinks.length > 0 ? (
        <div className="flex flex-wrap gap-3">
          {socialLinks.map((link, idx) => {
            const Icon = getIcon(link.platform);
            return Icon ? (
              <a
                key={idx}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition"
                aria-label={link.platform}
              >
                <Icon className="w-5 h-5" />
              </a>
            ) : null;
          })}
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">
          {language === 'am' ? 'ማህበራዊ ሚዲያ የለም' : 'No social links'}
        </p>
      )}
    </div>
  );
}