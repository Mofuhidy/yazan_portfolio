export const siteSettings = {
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    {
      name: 'siteTitle',
      title: 'Site Title (English)',
      type: 'string',
      initialValue: 'Yazan - Graphic Designer',
    },
    {
      name: 'siteTitleAr',
      title: 'Site Title (Arabic)',
      type: 'string',
      initialValue: 'يزن - مصمم جرافيك',
    },
    {
      name: 'heroTagline',
      title: 'Hero Tagline (English)',
      type: 'string',
    },
    {
      name: 'heroTaglineAr',
      title: 'Hero Tagline (Arabic)',
      type: 'string',
    },
    {
      name: 'ctaText',
      title: 'CTA Button Text (English)',
      type: 'string',
      initialValue: 'View My Work',
    },
    {
      name: 'ctaTextAr',
      title: 'CTA Button Text (Arabic)',
      type: 'string',
      initialValue: 'شاهد أعمالي',
    },
    {
      name: 'ogImage',
      title: 'Open Graph Image',
      type: 'image',
      description: 'Image for social sharing previews',
    },
  ],
}