import { Link } from 'react-router-dom';
import { siteSettings } from '../../contents/siteContents';
import { getImageUrl  } from '../../lib/image';

interface LogoProps {
  agencyName: string;
}

export function Logo({ agencyName }: LogoProps) {
  const settings = siteSettings();
  const logoImage = settings?.logo;

  const logoUrl = logoImage ? getImageUrl(logoImage) : null;
console.log('logoImage: ', logoImage)
console.log('logoUrl: ', logoUrl)
  return (
    <Link to="/" className="flex items-center gap-2 text-xl font-bold hover:opacity-80 transition">
      {logoUrl ? (
        <img 
          src={logoUrl} 
          alt={agencyName} 
          className="h-8 w-auto object-contain"
        />
      ) : (
        <span className="text-primary">✦</span>
      )}
      {agencyName}
    </Link>
  );
}