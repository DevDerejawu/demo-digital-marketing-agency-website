import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'deployTrigger',
  title: 'Deploy Trigger',
  type: 'document',
  fields: [
    defineField({
      name: 'deploy',
      title: '🚀 Deploy',
      type: 'boolean',
      description: 'Toggle this ON then OFF to trigger a deploy',
      initialValue: false,
    }),
  ],
  preview: {
    prepare() {
      return {
        title: '🚀 Deploy Trigger',
        subtitle: 'Toggle to deploy',
      };
    },
  },
});