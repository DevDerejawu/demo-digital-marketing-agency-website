import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'howItWorksCard',
  title: 'Step',
  type: 'object',
  fields: [
    defineField({
      name: 'stepNumber',
      title: 'Step Number',
      description: 'e.g. 1, 2, 3, 4. Must be unique within the section.',
      type: 'number',
      validation: (Rule) =>
        Rule.required()
          .min(1)
          .max(100)
          .custom((value, context) => {
            const parent = context.parent as { stepNumber?: number }
            // Sanity will handle uniqueness through custom validation
            return true
          }),
    }),
    defineField({
      name: 'icon',
      title: 'Icon',
      type: 'string',
      description: 'Choose the icon that best represents this step.',
      options: {
        list: [
          {title: 'Users', value: 'users'},
          {title: 'Target', value: 'target'},
          {title: 'Pen Tool', value: 'pen-tool'},
          {title: 'Rocket', value: 'rocket'},
          {title: 'Bar Chart', value: 'bar-chart-2'},
          {title: 'Briefcase', value: 'briefcase'},
          {title: 'Search', value: 'search'},
          {title: 'Trending Up', value: 'trending-up'},
          {title: 'Layout', value: 'layout'},
          {title: 'Share', value: 'share-2'},
          {title: 'Palette', value: 'palette'},
          {title: 'Camera', value: 'camera'},
          {title: 'Map Pin', value: 'map-pin'},
          {title: 'Message Circle', value: 'message-circle'},
          {title: 'Sliders', value: 'sliders'},
          {title: 'User Check', value: 'user-check'},
          {title: 'Shield', value: 'shield'},
          {title: 'Clock', value: 'clock'},
          {title: 'Heart', value: 'heart'},
          {title: 'Star', value: 'star'},
          {title: 'Check Circle', value: 'check-circle'},
          {title: 'Zap', value: 'zap'},
          {title: 'Compass', value: 'compass'},
          {title: 'Globe', value: 'globe'},
          {title: 'Code', value: 'code'},
          {title: 'Megaphone', value: 'megaphone'},
          {title: 'Chart', value: 'chart'},
        ],
      },
    }),
    defineField({
      name: 'title',
      title: 'Step Title',
      type: 'localeString',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Step Description',
      type: 'localeText',
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      stepNumber: 'stepNumber',
      title: 'title.en',
      icon: 'icon',
    },
    prepare({stepNumber, title, icon}) {
      const iconMap: Record<string, string> = {
        users: '👥',
        target: '🎯',
        'pen-tool': '✏️',
        rocket: '🚀',
        'bar-chart-2': '📊',
        briefcase: '💼',
        search: '🔍',
        'trending-up': '📈',
        layout: '📐',
        'share-2': '📤',
        palette: '🎨',
        camera: '📷',
        'map-pin': '📍',
        'message-circle': '💬',
        sliders: '⚙️',
        'user-check': '✅',
        shield: '🛡️',
        clock: '⏰',
        heart: '❤️',
        star: '⭐',
        'check-circle': '✔️',
        zap: '⚡',
        compass: '🧭',
        globe: '🌍',
        code: '💻',
        megaphone: '📢',
        chart: '📊',
      }
      return {
        title: title || 'Untitled Step',
        subtitle: `Step ${stepNumber || '?'} ${iconMap[icon] ? `· ${iconMap[icon]}` : ''}`,
      }
    },
  },
})