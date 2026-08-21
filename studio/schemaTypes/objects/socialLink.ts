import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'socialLink',
  title: 'Social / Messaging Link',
  type: 'object',
  fields: [
    defineField({
      name: 'platform',
      title: 'Platform',
      type: 'string',
      options: {
        list: [
          {title: 'Facebook', value: 'facebook'},
          {title: 'Instagram', value: 'instagram'},
          {title: 'LinkedIn', value: 'linkedin'},
          {title: 'TikTok', value: 'tiktok'},
          {title: 'Telegram', value: 'telegram'},
          {title: 'WhatsApp', value: 'whatsapp'},
          {title: 'Twitter / X', value: 'twitter'},
          {title: 'YouTube', value: 'youtube'},
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'url',
      title: 'Link',
      type: 'url',
      description:
        'Full link, e.g. https://facebook.com/yourpage, https://wa.me/2519XXXXXXXX, or https://t.me/yourchannel',
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      title: 'platform',
      subtitle: 'url',
    },
  },
})