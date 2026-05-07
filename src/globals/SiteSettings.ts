import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Ustawienia strony',
  admin: {
    group: 'Konfiguracja',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'siteName',
      label: 'Nazwa strony',
      type: 'text',
      defaultValue: 'Isabella Morelli',
    },
    {
      name: 'siteDescription',
      label: 'Opis strony (SEO)',
      type: 'textarea',
      defaultValue: 'Fashion Stylist & Creative Director — personal styling, sesje zdjęciowe, wizerunek',
    },
    {
      name: 'logo',
      label: 'Logo (opcjonalnie)',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'favicon',
      label: 'Favicon',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'socialMedia',
      label: 'Social Media',
      type: 'group',
      fields: [
        { name: 'instagram', label: 'Instagram URL', type: 'text' },
        { name: 'pinterest', label: 'Pinterest URL', type: 'text' },
        { name: 'linkedin', label: 'LinkedIn URL', type: 'text' },
        { name: 'tiktok', label: 'TikTok URL', type: 'text' },
      ],
    },
  ],
}