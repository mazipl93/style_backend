import type { CollectionConfig } from 'payload'

export const Subscribers: CollectionConfig = {
  slug: 'subscribers',
  labels: {
    singular: 'Subskrybent',
    plural: 'Newsletter — Subskrybenci',
  },
  admin: {
    useAsTitle: 'email',
    group: 'Komunikacja',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'email',
      label: 'Email',
      type: 'email',
      required: true,
      unique: true,
    },
    {
      name: 'active',
      label: 'Aktywny',
      type: 'checkbox',
      defaultValue: true,
    },
  ],
}