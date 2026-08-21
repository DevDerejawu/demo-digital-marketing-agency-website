import { useAppContext } from '../../contexts/AppContext';

interface FooterBottomProps {
  agencyName: string;
}

export function FooterBottom({ agencyName }: FooterBottomProps) {
  const { language } = useAppContext();
  const currentYear = new Date().getFullYear();

  return (
    <div className="border-t mt-8 pt-6 text-center text-sm text-muted-foreground">
      <p>
        © {currentYear} {agencyName}.{' '}
        {language === 'am' ? 'መብቱ በህግ የተጠበቀ ነው' : 'All rights reserved.'}
      </p>
    </div>
  );
}