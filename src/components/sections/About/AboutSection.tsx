import { useAppContext } from '../../../context/AppContext';
import { about } from '../../../contents/siteContents';
import { getLocalizedText } from '../../../lib/locale';
import { getImageUrl } from '../../../lib/image';
import { SectionHeader } from '../../common/SectionHeader';


interface AboutSectionProps {
  variant?: 'homepage' | 'subpage';
}

export function AboutSection({ variant = 'homepage' }: AboutSectionProps) {
  const { language } = useAppContext();
  const section = about();

  if (!section || section.enabled === false) return null;

  const isHomepage = variant === 'homepage';
  const sectionPadding = isHomepage ? 'py-12 md:py-16' : 'py-8 md:py-12';
  const imageUrl = section.image ? getImageUrl(section.image, { width: 1200, height: 600, quality: 85 }) : null;
  const mission = section.mission ? getLocalizedText(section.mission, language) : undefined;
  const vision = section.vision ? getLocalizedText(section.vision, language) : undefined;
  const values = section.values || [];
  const stats = section.stats || [];

  return (
    <section className={sectionPadding}>
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <SectionHeader
          title={section.sectionTitle}
          subtitle={section.sectionSubtitle}
          introBody={section.introBody}
          variant={variant}
        />

        {/* Image */}
        {imageUrl && (
          <div className="mb-8 rounded-xl overflow-hidden">
            <img
              src={imageUrl}
              alt={getLocalizedText(section.sectionTitle, language)}
              className="w-full h-64 md:h-80 object-cover"
              loading="lazy"
            />
          </div>
        )}

        {/* Mission & Vision */}
        {(mission || vision) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {mission && (
              <div className="bg-card border rounded-xl p-6">
                <h3 className="font-semibold mb-2">
                  {language === 'am' ? 'ተልዕኮ' : 'Mission'}
                </h3>
                <p className="text-sm text-muted-foreground">{mission}</p>
              </div>
            )}
            {vision && (
              <div className="bg-card border rounded-xl p-6">
                <h3 className="font-semibold mb-2">
                  {language === 'am' ? 'ራዕይ' : 'Vision'}
                </h3>
                <p className="text-sm text-muted-foreground">{vision}</p>
              </div>
            )}
          </div>
        )}

        {/* Values */}
        {values.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {values.map((value, idx) => (
              <div key={idx} className="bg-card border rounded-xl p-4">
                <h4 className="font-semibold text-sm mb-1">
                  {getLocalizedText(value.title, language)}
                </h4>
                {value.description && (
                  <p className="text-sm text-muted-foreground">
                    {getLocalizedText(value.description, language)}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Stats */}
        {stats.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center bg-card border rounded-xl p-4">
                <div className="text-2xl font-bold text-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground">
                  {getLocalizedText(stat.label, language)}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}