import type { GlobalConfig } from 'payload'

export const HomePage: GlobalConfig = {
  slug: 'home-page',
  label: 'Strona oferty',
  admin: {
    group: 'Treści stron',
  },
  access: {
    read: () => true,
  },
  fields: [
    // Hero
    {
      name: 'hero',
      label: 'Sekcja Hero (pierwsza)',
      type: 'group',
      fields: [
        { name: 'eyebrow', label: 'Mały tekst nad tytułem', type: 'text', defaultValue: 'Fashion Stylist & Creative Director' },
        { name: 'title', label: 'Tytuł', type: 'text', defaultValue: 'Tworzę styl, który mówi za Ciebie' },
        { name: 'subtitle', label: 'Podtytuł', type: 'textarea', defaultValue: 'Personal styling, sesje zdjęciowe, wizerunek — dla tych, którzy chcą być zapamiętani.' },
        { name: 'ctaText', label: 'Tekst przycisku', type: 'text', defaultValue: 'Zobacz Portfolio' },
      ],
    },
    // About
    {
      name: 'about',
      label: 'Sekcja O mnie',
      type: 'group',
      fields: [
        { name: 'name', label: 'Imię i nazwisko', type: 'text', defaultValue: 'Isabella Morelli' },
        { name: 'description1', label: 'Opis (akapit 1)', type: 'textarea', defaultValue: 'Od ponad 12 lat pomagam kobietom i mężczyznom odkrywać ich unikalny styl. Pracowałam przy sesjach dla Vogue, Harpers Bazaar, Elle oraz stylizowałam gwiazdy na czerwone dywany od Cannes po Warszawę.' },
        { name: 'description2', label: 'Opis (akapit 2)', type: 'textarea', defaultValue: 'Wierzę, że styl to nie tylko ubrania — to język, którym opowiadasz światu o sobie.' },
        { name: 'yearsExperience', label: 'Lata doświadczenia', type: 'number', defaultValue: 12 },
        { name: 'clientsCount', label: 'Liczba klientów', type: 'number', defaultValue: 300 },
        { name: 'coversCount', label: 'Liczba okładek', type: 'number', defaultValue: 50 },
      ],
    },
    // Contact
    {
      name: 'contact',
      label: 'Dane kontaktowe',
      type: 'group',
      fields: [
        { name: 'email', label: 'Email', type: 'email', defaultValue: 'hello@isabellamorelli.com' },
        { name: 'phone', label: 'Telefon', type: 'text', defaultValue: '+48 123 456 789' },
        { name: 'address', label: 'Adres studia', type: 'textarea', defaultValue: 'ul. Mokotowska 42, 00-001 Warszawa' },
      ],
    },
  ],
}