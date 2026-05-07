import type { CollectionConfig } from 'payload'

export const Testimonials: CollectionConfig = {
  slug: 'testimonials',
  labels: {
    singular: 'Opinia',
    plural: 'Opinie klientów',
  },
  admin: {
    useAsTitle: 'author',
    group: 'Treści',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'quote',
      label: 'Cytat',
      type: 'textarea',
      required: true,
    },
    {
      name: 'author',
      label: 'Autor',
      type: 'text',
      required: true,
    },
    {
      name: 'role',
      label: 'Rola / firma',
      type: 'text',
    },
  ],
}