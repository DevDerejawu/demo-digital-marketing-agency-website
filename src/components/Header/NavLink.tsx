import { Link } from 'react-router-dom';
import { type ReturnedLinkType } from '../../utils/linkResolver';

interface NavLinkProps {
  item: ReturnedLinkType;
  label: string;
  className?: string;
}

export function NavLink({ item, label, className = '' }: NavLinkProps) {
  const displayLabel = label.length > 15 
    ? `${label.slice(0, 15)}...` 
    : label;

  // For anchor links, use regular <a> tag with smooth scroll
  if (item.isAnchor) {
    const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      const id = item.href.replace('/#', '');
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        // Update URL without causing page reload
        window.history.pushState(null, '', `/#${id}`);
      }
    };

    return (
      <a
        href={item.href}
        className={`text-sm hover:text-primary transition ${className}`}
        onClick={handleAnchorClick}
      >
        {displayLabel}
      </a>
    );
  }

  // For subpage links, use React Router's Link
  return (
    <Link
      to={item.href}
      className={`text-sm hover:text-primary transition ${className}`}
    >
      {displayLabel}
    </Link>
  );
}