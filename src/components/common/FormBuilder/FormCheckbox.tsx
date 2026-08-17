import type{ UseFormRegister } from 'react-hook-form';
import { useAppContext } from '../../../context/AppContext';
import { combineValidationRules } from '../../../lib/combineValidationRules';

interface FormCheckboxProps {
  field: any;
  register: UseFormRegister<any>;
  error?: { message?: string };
  label: string;
  helpText?: string;
}

export function FormCheckbox({ field, register, error, label, helpText }: FormCheckboxProps) {
  const {language} = useAppContext()
      const rules = combineValidationRules(field.validations? field.validations : [], language);
  return (
    <div className="col-span-2">
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          required={field.required} 
          {...register(field.fieldName, rules)}
          className="w-4 h-4 rounded border focus:ring-2 focus:ring-primary"
        />
        {label} {field.required && <span className="text-destructive">*</span>}
      </label>
      {helpText && <p className="text-xs text-muted-foreground mt-1">{helpText}</p>}
      {error && <p className="text-xs text-destructive mt-1">{error.message}</p>}
    </div>
  );
}