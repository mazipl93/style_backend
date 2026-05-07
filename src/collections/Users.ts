import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  auth: {
    tokenExpiration: 7200,
    maxLoginAttempts: 5,
  },
  admin: {
    useAsTitle: 'email',
    group: 'System',
  },
  access: {
    create: () => true,
    read: () => true,
  },
  fields: [
    {
      name: 'name',
      label: 'Imię i nazwisko',
      type: 'text',
    },
    {
      name: 'role',
      label: 'Rola',
      type: 'select',
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'Edytor', value: 'editor' },
      ],
      defaultValue: 'admin',
    },
  ],
}