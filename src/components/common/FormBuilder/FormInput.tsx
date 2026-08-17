import type{ UseFormRegister } from 'react-hook-form';
import { combineValidationRules } from '../../../lib/combineValidationRules';
import { useAppContext } from '../../../context/AppContext';
import type { FormField } from '../../../types/form';
interface FormInputProps {
  field: FormField;
  register: UseFormRegister<any>;
  error?: { message?: string };
  label: string;
  placeholder?: string;
  helpText?: string;
  type?: string;
}

export function FormInput({ field, register, error, label, placeholder, helpText, type = 'text' }: FormInputProps) {
  const {language} = useAppContext()
  const rules = combineValidationRules(field.validations? field.validations : [], language);
  return (
    <div className={field.width === 'half' ? 'md:col-span-1' : 'md:col-span-2'}>
      <label htmlFor={field.fieldName} className="block text-sm font-medium mb-1">
        {label} {field.required && <span className="text-destructive">*</span>}
      </label>
      <input
        type={type}
        required={field.required}
        id={field.fieldName}
        {...register(field.fieldName, rules)}
        placeholder={placeholder}
        className={`w-full px-4 py-2 rounded-lg border bg-background focus:outline-none focus:ring-2 focus:ring-primary transition ${
          error ? 'border-destructive' : 'border-input'
        }`}
      />
      {helpText && <p className="text-xs text-muted-foreground mt-1">{helpText}</p>}
      {error && <p className="text-xs text-destructive mt-1">{error.message}</p>}
    </div>
  );
}