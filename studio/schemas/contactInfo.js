export const contactInfo = {
  name: 'contactInfo',
  title: 'Contact Information',
  type: 'document',
  fields: [
    {
      name: 'email',
      title: 'Email',
      type: 'string',
      validation: (Rule) => Rule.required().email(),
    },
    {
      name: 'phone',
      title: 'Phone',
      type: 'string',
    },
    {
      name: 'whatsapp',
      title: 'WhatsApp Number',
      type: 'string',
    },
    {
      name: 'instagram',
      title: 'Instagram URL',
      type: 'url',
    },
    {
      name: 'behance',
      title: 'Behance URL',
      type: 'url',
    },
    {
      name: 'linkedin',
      title: 'LinkedIn URL',
      type: 'url',
    },
    {
      name: 'address',
      title: 'Address (English)',
      type: 'string',
    },
    {
      name: 'addressAr',
      title: 'Address (Arabic)',
      type: 'string',
    },
  ],
  preview: {
    select: {
      title: 'email',
      subtitle: 'phone',
    },
  },
}