
export type FormDestination = {
  _id: 'formDestination';
  _type: 'formDestination';
  formDestinations?: ('email' | 'telegram')[];
  verifiedSenderEmail?: string;
  clientRecipientEmail?: string;
  telegramChatId?: string;
};