export const service = {
  name: 'service',
  title: 'Service',
  type: 'document',
  groups: [
    { title: 'English', name: 'en', default: true },
    { title: 'Arabic', name: 'ar' },
    { title: 'Settings', name: 'settings' },
  ],
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      group: 'en',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
      group: 'en',
    },
    {
      name: 'titleAr',
      title: 'Title (Arabic)',
      type: 'string',
      group: 'ar',
    },
    {
      name: 'descriptionAr',
      title: 'Description (Arabic)',
      type: 'text',
      group: 'ar',
    },
    {
      name: 'icon',
      title: 'Icon',
      type: 'string',
      group: 'settings',
      description: 'Optional — leave empty for default icon',
      options: {
        list: [
          { title: 'Design Services', value: 'MdDesignServices' },
          { title: 'Architecture', value: 'MdArchitecture' },
          { title: 'Bedroom', value: 'MdOutlineBedroomParent' },
          { title: 'Restaurant', value: 'MdRestaurant' },
          { title: 'Light', value: 'MdOutlineLightMode' },
          { title: 'Palette', value: 'MdPalette' },
        ],
      },
    },
    {
      name: 'order',
      title: 'Display Order',
      type: 'number',
      group: 'settings',
      initialValue: 0,
      description: 'Lower numbers appear first',
    },
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'description',
    },
  },
}