import { siteSettings } from "../../contents/siteContents";
import { useAppContext } from "../../contexts/AppContext";

interface FooterBrandProps {
  agencyName: string;
  legalName?: string;
  tagline?: string;
  tinNumber?: string;
  businessLicenseNumber?: string;
  licensedBy?: string;
}

export function FooterBrand({
  agencyName,
  legalName,
  tagline,
  tinNumber,
  businessLicenseNumber,
  licensedBy,
}: FooterBrandProps) {
  const { language } = useAppContext();
  const settings = siteSettings();

  const areasServed = settings?.areasServed || [];
  return (
    <div>
      <h3 className="text-xl font-bold mb-2">{agencyName}</h3>
      {legalName && (
        <p className="text-sm text-muted-foreground mb-1">{legalName}</p>
      )}
      {tagline && (
        <p className="text-sm text-muted-foreground">{tagline}</p>
      )}
      {tinNumber && (
        <p className="text-xs text-muted-foreground mt-2">TIN: {tinNumber}</p>
      )}
      {businessLicenseNumber && licensedBy && (
        <p className="text-xs text-muted-foreground">
          {licensedBy} · License: {businessLicenseNumber}
        </p>
      )}

      {areasServed.length > 0 && (
        <div className="mt-3 pt-3 border-t">
          <p className="text-xs text-muted-foreground">
            {language === 'am' ? 'የምናገለግል ከተሞች' : 'Areas Served'}:
          </p>
          <p className="text-xs text-muted-foreground">
            {areasServed.join(', ')}
          </p>
        </div>
      )}
    </div>
  );
}