import {defineField, defineType} from 'sanity'
export default defineType({
  name: 'featureCard',
  title: 'Feature',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'localeString',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'icon',
      title: 'Icon',
      type: 'string',
      options: {
        list: [
          {title: 'Map Pin', value: 'map-pin'},
          {title: 'Bar Chart', value: 'bar-chart-2'},
          {title: 'Message Circle', value: 'message-circle'},
          {title: 'Sliders', value: 'sliders'},
          {title: 'User Check', value: 'user-check'},
          {title: 'Trending Up', value: 'trending-up'},
          {title: 'Shield', value: 'shield'},
          {title: 'Clock', value: 'clock'},
          {title: 'Heart', value: 'heart'},
          {title: 'Star', value: 'star'},
          {title: 'Check Circle', value: 'check-circle'},
          {title: 'Zap', value: 'zap'},
        ],
      },
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'localeText',
      validation: (Rule) => Rule.required(),
    }),
  ],

  preview: {
    select: {
      title: 'title.en',
      subtitle: 'description.en',
    },
  },
})

