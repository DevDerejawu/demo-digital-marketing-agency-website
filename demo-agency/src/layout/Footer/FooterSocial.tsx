import { useAppContext } from '../../contexts/AppContext';
import { getIconStyle } from '../../lib/icons'; 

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
            const iconStyle = getIconStyle(link.platform, 'social');
            const Icon = iconStyle?.icon;

            return Icon ? (
              <a
                key={idx}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`transition hover:scale-110 ${iconStyle?.iconColor || 'text-muted-foreground hover:text-primary'}`}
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