import { Link } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import type { ReturnedLinkType } from '../../utils/linkResolver';

interface FooterNavProps {
  navLinks: ReturnedLinkType[];
}

export function FooterNav({ navLinks }: FooterNavProps) {
  const { language } = useAppContext();

  // Determine number of columns based on link count (returns a NUMBER)
  const getColumnCount = () => {
    if (navLinks.length <= 4) return 1;
    return 2;
  };

  const columnCount = getColumnCount();

  // Distribute links evenly across columns
  const distributeLinks = () => {
    const cols: ReturnedLinkType[][] = Array.from({ length: columnCount }, () => []);
    navLinks.forEach((link, index) => {
      cols[index % columnCount].push(link);
    });
    return cols;
  };

  const columnsData = distributeLinks();

  // Helper to get label text with fallback
  const getLabelText = (item: ReturnedLinkType) => {
    if (!item.label) return 'Link';
    return language === 'am' ? item.label.am || item.label.en : item.label.en;
  };

  // Determine grid columns class
  const gridCols = columnCount >= 6 ? 'grid-cols-1' : 'grid-cols-2';

  return (
    <div>
      <h4 className="font-semibold mb-3">
        {language === 'am' ? 'አገናኞች' : 'Quick Links'}
      </h4>
      <div className={`grid ${gridCols} gap-x-4`}>
        {columnsData.map((col, colIndex) => (
          <div key={colIndex} className="flex flex-col gap-y-1">
            {col.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className="text-sm text-muted-foreground hover:text-primary transition"
              >
                {getLabelText(item)}
              </Link>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}