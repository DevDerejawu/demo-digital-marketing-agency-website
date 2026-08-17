import { useAppContext } from '../../../context/AppContext';
import { leadForm } from '../../../contents/siteContents';
import { getLocalizedText } from '../../../lib/locale';
import { SectionHeader } from '../../common/SectionHeader';
import { FormBuilder } from '../../common/FormBuilder';

interface LeadFormSectionProps {
  variant?: 'homepage' | 'subpage';
}

export function LeadFormSection({ variant = 'homepage' }: LeadFormSectionProps) {
  const { language } = useAppContext();
  const section = leadForm();

  if (!section || section.enabled === false) return null;
  if (!section.fields || section.fields.length === 0) return null;

  const isHomepage = variant === 'homepage';
  const sectionPadding = isHomepage ? 'py-12 md:py-16' : 'py-8 md:py-12';

  const formTitle = section.formTitle ? getLocalizedText(section.formTitle, language) : undefined;
  const formSubtitle = section.formSubtitle ? getLocalizedText(section.formSubtitle, language) : undefined;

  return (
    <section className={sectionPadding}>
      <div className="container mx-auto px-4 max-w-3xl">
        <SectionHeader
          title={section.sectionTitle}
          subtitle={section.sectionSubtitle}
          introBody={section.introBody}
          variant={variant}
        />

        {formTitle && (
          <h3 className="text-xl font-semibold text-center mb-2">{formTitle}</h3>
        )}
        {formSubtitle && (
          <p className="text-center text-muted-foreground text-sm mb-6">{formSubtitle}</p>
        )}

        <FormBuilder
          fields={section.fields}
          submitButtonLabel={section.submitButtonLabel}
          formType="From lead filed from"
        />
      </div>
    </section>
  );
}