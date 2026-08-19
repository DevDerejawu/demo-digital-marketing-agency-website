import type { UseFormRegister } from 'react-hook-form';
import { getLocalizedText } from '../../../lib/locale';
import { useAppContext } from '../../../context/AppContext';
import { combineValidationRules } from '../../../lib/combineValidationRules';
import type { LocaleString } from '../../../types/locale';

interface FormSelectProps {
  field: any;
  register: UseFormRegister<any>;
  error?: { message?: string };
  label: string;
  placeholder?: string;
  helpText?: string;
}

export function FormSelect({ field, register, error, label, placeholder, helpText }: FormSelectProps) {
  const { language } = useAppContext();
  const rules = combineValidationRules(field.validations ? field.validations : [], language);
  const options = field.options || [];

  const colSpan = field.width === 'half' ? 'md:col-span-1' : 'md:col-span-2';

  return (
    <div className={`col-span-2 ${colSpan}`}>
      <label htmlFor={field.fieldName} className="block text-sm font-medium mb-1">
        {label} {field.required && <span className="text-destructive">*</span>}
      </label>
      <select
        id={field.fieldName}
        required={field.required}
        {...register(field.fieldName, rules)}
        className={`w-full px-4 py-2 rounded-lg border bg-background focus:outline-none focus:ring-2 focus:ring-primary transition ${
          error ? 'border-destructive' : 'border-input'
        }`}
      >
        <option value="">{placeholder || 'Select...'}</option>
        {options.map((option: LocaleString, idx: number) => (
          <option key={idx} value={getLocalizedText(option, language)}>
            {getLocalizedText(option, language)}
          </option>
        ))}
      </select>
      {helpText && <p className="text-xs text-muted-foreground mt-1">{helpText}</p>}
      {error && <p className="text-xs text-destructive mt-1">{error.message}</p>}
    </div>
  );
}