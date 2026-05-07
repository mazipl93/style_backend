import { buildConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'

import { Users } from './collections/Users'
import { Posts } from './collections/Posts'
import { Projects } from './collections/Projects'
import { Services } from './collections/Services'
import { Testimonials } from './collections/Testimonials'
import { Partners } from './collections/Partners'
import { Subscribers } from './collections/Subscribers'
import { ContactMessages } from './collections/ContactMessages'
import { Media } from './collections/Media'

import { SiteSettings } from './globals/SiteSettings'
import { HomePage } from './globals/HomePage'
import { ContactInfo } from './globals/ContactInfo'

export default buildConfig({
  secret: process.env.PAYLOAD_SECRET || 'style-secret-2026',
  serverURL: process.env.PAYLOAD_PUBLIC_SERVER_URL || 'http://localhost:3000',

  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: ' — Isabella Morelli',
    },
  },

  collections: [
    Users,
    Posts,
    Projects,
    Services,
    Testimonials,
    Partners,
    Subscribers,
    ContactMessages,
    Media,
  ],

  globals: [
    SiteSettings,
    HomePage,
    ContactInfo,
  ],

  editor: lexicalEditor(),

  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
      ssl: {
        rejectUnauthorized: false,
      },
    },
    push: true,
  }),

  onInit: async () => {
    console.log('Payload initialized')
  },

  cors: [
    process.env.PAYLOAD_PUBLIC_SERVER_URL || 'http://localhost:3000',
    'https://style-five-roan.vercel.app',
  ],

  csrf: [
    process.env.PAYLOAD_PUBLIC_SERVER_URL || 'http://localhost:3000',
    'https://style-five-roan.vercel.app',
  ],
})