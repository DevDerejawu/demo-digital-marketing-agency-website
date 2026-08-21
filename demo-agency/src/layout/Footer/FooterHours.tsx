import { useAppContext } from '../../contexts/AppContext';

interface FooterHoursProps {
  businessHours?: string;
}

export function FooterHours({ businessHours }: FooterHoursProps) {
  const { language } = useAppContext();

  return (
    <div>
      <h4 className="font-semibold mb-3">
        {language === 'am' ? 'የስራ ሰዓት' : 'Business Hours'}
      </h4>
      {businessHours ? (
        <p className="text-sm text-muted-foreground whitespace-pre-line">
          {businessHours}
        </p>
      ) : (
        <p className="text-sm text-muted-foreground">
          {language === 'am' ? 'አልተገለጸም' : 'Not specified'}
        </p>
      )}
    </div>
  );
}