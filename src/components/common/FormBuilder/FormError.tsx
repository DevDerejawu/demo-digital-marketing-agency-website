interface FormErrorProps {
  error?: { message?: string };
}
export function FormError({ error }: FormErrorProps) {
  if (!error?.message) return null;
  return <p className="text-xs text-destructive mt-1">{error.message}</p>;
}