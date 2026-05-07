import type { CollectionConfig } from 'payload'

export const Projects: CollectionConfig = {
  slug: 'projects',
  labels: {
    singular: 'Projekt',
    plural: 'Portfolio',
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'featured', 'createdAt'],
    group: 'Treści',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      label: 'Tytuł projektu',
      type: 'text',
      required: true,
    },
    {
      name: 'category',
      label: 'Kategoria',
      type: 'select',
      required: true,
      options: [
        { label: 'Sesja okładkowa', value: 'cover' },
        { label: 'Red Carpet', value: 'redcarpet' },
        { label: 'Personal Styling', value: 'personal' },
        { label: 'Kampania', value: 'campaign' },
        { label: 'Backstage', value: 'backstage' },
      ],
    },
    {
      name: 'image',
      label: 'Zdjęcie',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'description',
      label: 'Krótki opis',
      type: 'textarea',
    },
    {
      name: 'featured',
      label: 'Wyróżniony projekt',
      type: 'checkbox',
      defaultValue: false,
    },
    {
      name: 'order',
      label: 'Kolejność',
      type: 'number',
      defaultValue: 1,
      admin: {
        position: 'sidebar',
      },
    },
  ],
}