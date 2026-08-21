import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'imageWithFallback',
  title: 'Image (Upload or URL)',
  type: 'object',
  fields: [
    defineField({
      name: 'image',
      title: 'Upload Image',
      type: 'image',
       options: { hotspot: true },
      description: 'Upload an image to Sanity',
      hidden: ({ parent }: any) => parent?.url && parent.url.length > 0,
    }),
    defineField({
      name: 'url',
      title: 'External Image URL',
      type: 'url',
      description: 'Or paste an external image URL (if not uploaded)',
      hidden: ({ parent }: any) => parent?.image && parent.image.asset,
    }),
  ],
  preview: {
    select: {
      image: 'image',
      url: 'url',
    },
    prepare({ image, url }) {
      return {
        title: image ? '📷 Uploaded Image' : url ? '🔗 External URL' : 'No image',
        media: image || url,
      };
    },
  },
});