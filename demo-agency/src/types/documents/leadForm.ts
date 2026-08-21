import type{ LocaleString, LocaleText } from '../locale';
import type{ FormField } from '../form';
import type{ SectionMetaFields } from '../section';
import type { Seo } from '../seo';

export type LeadForm = {
  _id: 'leadForm';
  _type: 'leadForm';
} & SectionMetaFields & {
  formTitle?: LocaleString;
  formSubtitle?: LocaleText;
  fields: FormField[];
  submitButtonLabel: LocaleString;
  successMessage: LocaleText;
  errorMessage: LocaleText;
  seo?: Seo
};