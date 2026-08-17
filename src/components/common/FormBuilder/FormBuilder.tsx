import { useForm } from "react-hook-form";
import { useAppContext } from "../../../context/AppContext";
import { getLocalizedText } from "../../../lib/locale";
import { FormField } from "./FormField";
import type { FormField as FormFieldType } from "../../../types/form";
import { Spinner } from "../Spinner";
import { siteContent } from "../../../contents/siteContents";
import toast from "react-hot-toast";
import { sendEvent } from "../../../lib/analytics";

interface FormBuilderProps {
  fields: FormFieldType[];
  submitButtonLabel: { en: string; am?: string };
  formType: string;
}

export function FormBuilder({ fields, submitButtonLabel, formType }: FormBuilderProps) {
  const { language } = useAppContext();
  const content = siteContent();

  const {
    register,
    handleSubmit,
    reset, // ◄ Crucial hook tool imported
    formState: { errors, isSubmitting },
  } = useForm();

  const submitForm = async (data: Record<string, any>, formType: string): Promise<boolean> => {
    const leadForm = content.leadForm;
    try {
      const formDestination = content.formDestination;

      const payload = {
        ...data,
        formDestinations: formDestination?.formDestinations || [],
        telegramChatId: formDestination?.telegramChatId || '',
        verifiedSenderEmail: formDestination?.verifiedSenderEmail || '',
        clientRecipientEmail: formDestination?.clientRecipientEmail || '',
      };

      if (payload.formDestinations.length === 0) {
        toast.error('Form is not configured to send to any destination.');
        return false;
      }

      

      const response = await fetch('/api/send-form', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Failed to send message');
      }

      sendEvent('Form', 'Submit', formType, 1);
      const successMessage = leadForm?.successMessage
        ? getLocalizedText(leadForm.successMessage, language)
        : 'Your message has been sent successfully!';

      toast.success(successMessage);
      return true; // ◄ Signal that submission completed cleanly

    } catch (error) {
      console.error('Form submission error:', error);
      const errorMessage = leadForm?.errorMessage
        ? getLocalizedText(leadForm.errorMessage, language)
        : 'Something went wrong. Please try again.';

      toast.error(errorMessage);
      return false;
    }
  };

  const onSubmit = async (data: any) => {
    const success = await submitForm(data, formType);
    if (success) {
      reset(); // ◄ Clears all fields and resolves state properties safely
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}  
      className="bg-card border rounded-xl p-6 md:p-8"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {fields.map((field) => (
          <FormField
            key={field._key}
            field={field}
            register={register}
            errors={errors}
          />
        ))}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full mt-6 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed"
      >
        {isSubmitting ? (
          <>
            <Spinner />
            {language === "am" ? "በመላክ ላይ..." : "Sending..."}
          </>
        ) : (
          getLocalizedText(submitButtonLabel, language)
        )}
      </button>
    </form>
  );
}
