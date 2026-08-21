import { FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import { useAppContext } from '../../contexts/AppContext';

interface FooterContactProps {
  phoneNumbers: string[];
  emailAddresses: string[];
  address?: string;
  city?: string;
}

export function FooterContact({
  phoneNumbers,
  emailAddresses,
  address,
  city,
}: FooterContactProps) {
  const { language } = useAppContext();

  return (
    <div>
      <h4 className="font-semibold mb-3">
        {language === 'am' ? 'እውቂያ' : 'Contact'}
      </h4>
      <ul className="space-y-2 text-sm">
        {phoneNumbers.map((phone, idx) => (
          <li key={idx} className="flex items-center gap-2">
            <FaPhone className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            <a href={`tel:${phone.replace(/\s/g, '')}`} className="hover:text-primary transition">
              {phone}
            </a>
          </li>
        ))}
        {emailAddresses.map((email, idx) => (
          <li key={idx} className="flex items-center gap-2">
            <FaEnvelope className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            <a href={`mailto:${email}`} className="hover:text-primary transition">
              {email}
            </a>
          </li>
        ))}
        {address && (
          <li className="flex items-start gap-2">
            <FaMapMarkerAlt className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-0.5" />
            <span className="text-muted-foreground">{address}</span>
          </li>
        )}
        {city && (
          <li className="flex items-center gap-2 pl-6 text-muted-foreground">
            {city}
          </li>
        )}
      </ul>
    </div>
  );
}