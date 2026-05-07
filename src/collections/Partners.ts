import type { CollectionConfig } from 'payload'

export const Partners: CollectionConfig = {
  slug: 'partners',
  labels: {
    singular: 'Partner',
    plural: 'Współprace / Marki',
  },
  admin: {
    useAsTitle: 'name',
    group: 'Treści',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'name',
      label: 'Nazwa marki',
      type: 'text',
      required: true,
    },
    {
      name: 'url',
      label: 'Link (opcjonalnie)',
      type: 'text',
    },
  ],
}