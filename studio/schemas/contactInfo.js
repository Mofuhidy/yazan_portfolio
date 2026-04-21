export const contactInfo = {
  name: 'contactInfo',
  title: 'Contact Info',
  type: 'document',
  groups: [
    { title: 'Contact', name: 'contact', default: true },
    { title: 'Social Links', name: 'social' },
    { title: 'Address', name: 'address' },
  ],
  fields: [
    {
      name: 'email',
      title: 'Email',
      type: 'string',
      group: 'contact',
      validation: (Rule) => Rule.required().email(),
    },
    {
      name: 'phone',
      title: 'Phone',
      type: 'string',
      group: 'contact',
      description: 'e.g. +967 775 664 851',
    },
    {
      name: 'whatsapp',
      title: 'WhatsApp Number',
      type: 'string',
      group: 'contact',
      description: 'Just the number, e.g. 967775664851',
    },
    {
      name: 'instagram',
      title: 'Instagram',
      type: 'url',
      group: 'social',
      description: 'Full URL: https://instagram.com/username',
    },
    {
      name: 'behance',
      title: 'Behance',
      type: 'url',
      group: 'social',
      description: 'Full URL: https://behance.net/username',
    },
    {
      name: 'linkedin',
      title: 'LinkedIn',
      type: 'url',
      group: 'social',
      description: 'Full URL: https://linkedin.com/in/username',
    },
    {
      name: 'address',
      title: 'Address',
      type: 'string',
      group: 'address',
    },
    {
      name: 'addressAr',
      title: 'Address (Arabic)',
      type: 'string',
      group: 'address',
    },
  ],
  preview: {
    select: {
      title: 'email',
      subtitle: 'phone',
    },
  },
}