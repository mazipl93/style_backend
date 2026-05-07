import { buildConfig } from 'payload'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'

// Kolekcje
import { Users } from './collections/Users'
import { Posts } from './collections/Posts'
import { Projects } from './collections/Projects'
import { Services } from './collections/Services'
import { Testimonials } from './collections/Testimonials'
import { Partners } from './collections/Partners'
import { Subscribers } from './collections/Subscribers'
import { ContactMessages } from './collections/ContactMessages'
import { Media } from './collections/Media'

// Globals
import { SiteSettings } from './globals/SiteSettings'
import { HomePage } from './globals/HomePage'
import { ContactInfo } from './globals/ContactInfo'

export default buildConfig({
  secret: process.env.PAYLOAD_SECRET || 'moj-super-tajny-klucz-2026',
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

  db: sqliteAdapter({
    client: {
      url: process.env.DATABASE_URL || 'file:./payload-cms.db',
    },
  }),

  cors: [
    process.env.PAYLOAD_PUBLIC_SERVER_URL || 'http://localhost:3000',
    'http://localhost:4321',
  ],

  csrf: [
    process.env.PAYLOAD_PUBLIC_SERVER_URL || 'http://localhost:3000',
    'http://localhost:4321',
  ],
})