import type{ UseFormRegister } from 'react-hook-form';
import { useAppContext } from '../../../context/AppContext';
import { combineValidationRules } from '../../../lib/combineValidationRules';
import type { FormField } from '../../../types/form';
interface FormTextareaProps {
  field: FormField;
  register: UseFormRegister<any>;
  error?: { message?: string };
  label: string;
  placeholder?: string;
  helpText?: string;
}

export function FormTextarea({ field, register, error, label, placeholder, helpText }: FormTextareaProps) {
  const {language} = useAppContext()
  const rules = combineValidationRules(field.validations? field.validations : [], language);
  return (
    <div className="col-span-2">
      <label htmlFor={field.fieldName} className="block text-sm font-medium mb-1">
        {label} {field.required && <span className="text-destructive">*</span>}
      </label>
      <textarea
        id={field.fieldName}
        required={field.required}
        {...register(field.fieldName, rules)}
        rows={4}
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