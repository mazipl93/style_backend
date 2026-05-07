import type { CollectionConfig } from 'payload'

export const ContactMessages: CollectionConfig = {
  slug: 'contact-messages',
  labels: {
    singular: 'Wiadomość',
    plural: 'Wiadomości z formularza',
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'email', 'service', 'read', 'createdAt'],
    group: 'Komunikacja',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'name',
      label: 'Imię i nazwisko',
      type: 'text',
      required: true,
    },
    {
      name: 'email',
      label: 'Email',
      type: 'email',
      required: true,
    },
    {
      name: 'service',
      label: 'Wybrana usługa',
      type: 'select',
      options: [
        { label: 'Personal Styling', value: 'personal' },
        { label: 'Sesja zdjęciowa', value: 'session' },
        { label: 'Wizerunek / Red Carpet', value: 'redcarpet' },
        { label: 'Inne', value: 'other' },
      ],
    },
    {
      name: 'message',
      label: 'Wiadomość',
      type: 'textarea',
    },
    {
      name: 'read',
      label: 'Przeczytana',
      type: 'checkbox',
      defaultValue: false,
    },
  ],
}