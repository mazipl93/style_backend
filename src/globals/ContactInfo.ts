import type { GlobalConfig } from 'payload'

export const ContactInfo: GlobalConfig = {
  slug: 'contact-info',
  label: 'Formularz kontaktowy',
  admin: {
    group: 'Konfiguracja',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'emailRecipient',
      label: 'Email, na który przychodzą wiadomości',
      type: 'email',
      defaultValue: 'hello@isabellamorelli.com',
    },
    {
      name: 'successMessage',
      label: 'Tekst po wysłaniu formularza',
      type: 'text',
      defaultValue: 'Dziękuję za wiadomość! Odpowiem w ciągu 24 godzin.',
    },
  ],
}