import { defineField, defineType } from 'sanity'

// 1. Define a TypeScript interface for your Sanity Document state structure
interface FormSettingsDocument {
  formDestinations?: string[];
  [key: string]: any;
}

export default defineType({
  name: 'formDestination',
  title: 'Form Routing Destinations',
  type: 'document',
  fields: [
    defineField({
      name: 'formDestinations',
      title: 'Form Submission Destinations',
      description: 'Select where the website contact form should route user messages. You can check one or both.',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        list: [
          { title: '📧 Send to Email (via Brevo)', value: 'email' },
          { title: '✈️ Send to Telegram Channel/Bot', value: 'telegram' }
        ],
        layout: 'grid'
      },
      validation: Rule => Rule.required().min(1).error('You must select at least one delivery destination.')
    }),
    
    // Email Routing Configuration
    defineField({
      name: 'verifiedSenderEmail',
      title: 'Verified Domain Sender Email',
      description: 'The "From" email address. This MUST belong to your verified Brevo domain (e.g., alerts@yourdomain.com).',
      type: 'string',
      // 2. Cast 'document' as your custom interface type here:
      hidden: ({ document }) => {
        const doc = document as FormSettingsDocument;
        return !doc?.formDestinations?.includes('email');
      },
      validation: Rule => Rule.custom((value, context) => {
        const doc = context.document as FormSettingsDocument;
        if (doc?.formDestinations?.includes('email') && !value) {
          return 'This field is required when Email destination is active.';
        }
        return true;
      })
    }),

defineField({
  name: 'clientRecipientEmail',
  title: 'Client Notification Recipient Email (Optional)',
  description: 'The inbox where leads will land (e.g., owner@gmail.com). If left blank, it will automatically fallback and send to your Verified Domain Sender Email.',
  type: 'string',
  hidden: ({ document }) => {
    const doc = document as FormSettingsDocument;
    return !doc?.formDestinations?.includes('email');
  },
}),


    // Telegram Routing Configuration
    defineField({
      name: 'telegramChatId',
      title: 'Telegram Chat ID / Channel ID',
      description: 'The destination ID number where the bot should broadcast notifications (e.g., 987654321).',
      type: 'string',
      // 4. Apply the same fix here:
      hidden: ({ document }) => {
        const doc = document as FormSettingsDocument;
        return !doc?.formDestinations?.includes('telegram');
      },
      validation: Rule => Rule.custom((value, context) => {
        const doc = context.document as FormSettingsDocument;
        if (doc?.formDestinations?.includes('telegram') && !value) {
          return 'This field is required when Telegram destination is active.';
        }
        return true;
      }),
      
    })
  ],
 preview: {
  prepare() {
    return {
      title: 'Form Routing Destinations',
    }
  }
}
})
