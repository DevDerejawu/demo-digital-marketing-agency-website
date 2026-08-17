import { Link } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import type { ReturnedLinkType } from '../../utils/linkResolver';

interface FooterNavProps {
  navLinks: ReturnedLinkType[];
}

export function FooterNav({ navLinks }: FooterNavProps) {
  const { language } = useAppContext();

  // Split nav links into two columns for better layout
  const midPoint = Math.ceil(navLinks.length / 2);
  const firstColumn = navLinks.slice(0, midPoint);
  const secondColumn = navLinks.slice(midPoint);

  return (
    <div>
      <h4 className="font-semibold mb-3">
        {language === 'am' ? 'አገናኞች' : 'Quick Links'}
      </h4>
      <div className="grid grid-cols-2 gap-x-4 gap-y-1">
        {firstColumn.map((item) => (
          <Link
            key={item.href}
            to={item.href}
            className="text-sm text-muted-foreground hover:text-primary transition"
          >
            {language === 'am' ? item.label.am || item.label.en : item.label.en}
          </Link>
        ))}
        {secondColumn.map((item) => (
          <Link
            key={item.href}
            to={item.href}
            className="text-sm text-muted-foreground hover:text-primary transition"
          >
            {language === 'am' ? item.label.am || item.label.en : item.label.en}
          </Link>
        ))}
      </div>
    </div>
  );
}