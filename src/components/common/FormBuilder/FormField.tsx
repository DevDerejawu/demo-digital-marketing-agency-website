import type { UseFormRegister } from "react-hook-form";
import { getLocalizedText } from "../../../lib/locale";
import { useAppContext } from "../../../context/AppContext";
import { FormInput } from "./FormInput";
import { FormTextarea } from "./FormTextarea";
import { FormSelect } from "./FormSelect";
import { FormCheckbox } from "./FormCheckbox";
import type { FormField } from "../../../types/form";

interface FormFieldProps {
  field: FormField;
  register: UseFormRegister<any>;
  errors: any;
}

export function FormField({ field, register, errors }: FormFieldProps) {
  const { language } = useAppContext();
  const label = getLocalizedText(field.label, language);
  const placeholder = field.placeholder
    ? getLocalizedText(field.placeholder, language)
    : undefined;
  const helpText = field.helpText
    ? getLocalizedText(field.helpText, language)
    : undefined;
  const error = errors[field.fieldName];

  const commonProps = {
    field,
    register,
    error,
    label,
    placeholder,
    helpText,
  };

  switch (field.fieldType) {
    case "textarea":
      return <FormTextarea {...commonProps} />;
    case "select":
      return <FormSelect {...commonProps} />;
    case "checkbox":
      return <FormCheckbox {...commonProps} />;
    default:
      const type =
        field.fieldType === "email"
          ? "email"
          : field.fieldType === "tel"
            ? "tel"
            : field.fieldType === "number"
              ? "number"
              : field.fieldType === "date"
                ? "date"
                : "text";
      return <FormInput {...commonProps} type={type} />;
  }
}
