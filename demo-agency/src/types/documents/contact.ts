import type{ SectionMetaFields } from '../section';
import type{ FormField } from '../form';
import type { LocaleText } from '../locale';
import type { Seo } from '../seo';

export type Contact = {
  _id: 'contact';
  _type: 'contact';
} & SectionMetaFields & {   
  fields?: FormField[];
  formSuccessMessage?: LocaleText;
  formErrorMessage?: LocaleText;
  submitButtonLabel?: LocaleText;
  seo?:Seo
};