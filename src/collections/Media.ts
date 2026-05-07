import type { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: {
    singular: 'Zdjęcie',
    plural: 'Biblioteka mediów',
  },
  admin: {
    group: 'System',
  },
  access: {
    read: () => true,
  },
  upload: {
    staticDir: 'media',
    imageSizes: [
      {
        name: 'thumbnail',
        width: 400,
        height: 300,
        fit: 'cover',
      },
      {
        name: 'card',
        width: 768,
        height: 1024,
        fit: 'cover',
      },
      {
        name: 'hero',
        width: 1920,
        height: 1080,
        fit: 'cover',
      },
    ],
    adminThumbnail: 'thumbnail',
    mimeTypes: ['image/*'],
  },
  fields: [
    {
      name: 'alt',
      label: 'Tekst alternatywny (SEO)',
      type: 'text',
    },
    {
      name: 'credit',
      label: 'Autor zdjęcia',
      type: 'text',
    },
  ],
}