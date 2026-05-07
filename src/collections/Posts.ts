import type { CollectionConfig } from 'payload'

export const Posts: CollectionConfig = {
  slug: 'posts',
  labels: {
    singular: 'Wpis blogowy',
    plural: 'Blog',
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'status', 'publishedAt'],
    group: 'Treści',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      label: 'Tytuł wpisu',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      label: 'Slug (adres URL np. trendy-jesien-2026)',
      type: 'text',
      required: true,
      unique: true,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'featuredImage',
      label: 'Zdjęcie główne',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'category',
      label: 'Kategoria',
      type: 'select',
      required: true,
      options: [
        { label: 'Trendy 2026', value: 'trends' },
        { label: 'Personal Styling', value: 'personal' },
        { label: 'Backstage', value: 'backstage' },
        { label: 'Zrównoważona moda', value: 'sustainable' },
        { label: 'Wywiady', value: 'interviews' },
        { label: 'Lookbook', value: 'lookbook' },
      ],
    },
    {
      name: 'excerpt',
      label: 'Krótki opis (na listę)',
      type: 'textarea',
      maxLength: 250,
    },
    {
      name: 'content',
      label: 'Treść wpisu',
      type: 'textarea',
      required: true,
    },
    {
      name: 'status',
      label: 'Status',
      type: 'select',
      options: [
        { label: 'Szkic', value: 'draft' },
        { label: 'Opublikowany', value: 'published' },
      ],
      defaultValue: 'draft',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'publishedAt',
      label: 'Data publikacji',
      type: 'date',
      admin: {
        position: 'sidebar',
        date: {
          pickerAppearance: 'dayOnly',
        },
      },
    },
  ],
}