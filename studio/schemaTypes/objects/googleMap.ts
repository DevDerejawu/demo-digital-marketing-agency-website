import {defineField, defineType} from 'sanity'
export default defineType({
  name: 'googleMap',
  title: 'Google Map Settings',
  type: 'object',
  fields: [
    defineField({
      name: 'latitude',
      title: 'Latitude',
      type: 'number',
      validation: (Rule) =>
        Rule.custom((value, context) => {
          const {longitude, googleMapKey} = context.parent as {
            longitude?: string
            googleMapKey?: string
          }

          const anyFieldProvided = value || longitude || googleMapKey

          if (anyFieldProvided && !value) {
            return 'Latitude is required when Google Map is configured.'
          }

          return true
        }),
    }),

    defineField({
      name: 'longitude',
      title: 'Longitude',
      type: 'number',
      validation: (Rule) =>
        Rule.custom((value, context) => {
          const {latitude, googleMapKey} = context.parent as {
            latitude?: string
            googleMapKey?: string
          }

          const anyFieldProvided = value || latitude || googleMapKey

          if (anyFieldProvided && !value) {
            return 'Longitude is required when Google Map is configured.'
          }

          return true
        }),
    }),

    defineField({
      name: 'googleMapApiKey',
      title: 'Google Map API key',
      type: 'string',
      validation: (Rule) =>
        Rule.custom((value, context) => {
          const {latitude, longitude} = context.parent as {
            latitude?: string
            longitude?: string
          }

          const anyFieldProvided = value || latitude || longitude

          if (anyFieldProvided && !value) {
            return 'Google Maps API key is required when Google Map is configured.'
          }

          return true
        }),
    }),
  ],
})