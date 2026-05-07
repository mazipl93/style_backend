import type { CollectionConfig } from 'payload'

export const Services: CollectionConfig = {
  slug: 'services',
  labels: {
    singular: 'Usługa',
    plural: 'Usługi',
  },
  admin: {
    useAsTitle: 'title',
    group: 'Treści',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      label: 'Nazwa usługi',
      type: 'text',
      required: true,
    },
    {
      name: 'number',
      label: 'Numer (np. 01)',
      type: 'text',
      required: true,
    },
    {
      name: 'description',
      label: 'Opis usługi',
      type: 'textarea',
      required: true,
    },
  ],
}