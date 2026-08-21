import { useAppContext } from '../contexts/AppContext';
import { siteSettings } from '../contents/siteContents';

export function SimpleFooter() {
  const { language } = useAppContext();
  const settings = siteSettings();
  const agencyName = settings?.agencyName || 'Agency';
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-muted/50 mt-10">
      <div className="container mx-auto px-4 py-6 text-center">
        <p className="text-sm text-muted-foreground">
          © {currentYear} {agencyName}.{' '}
          {language === 'am' ? 'መብቱ በህግ የተጠበቀ ነው' : 'All rights reserved.'}
        </p>
      </div>
    </footer>
  );
}