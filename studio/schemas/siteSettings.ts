import { defineField, defineType } from 'sanity';

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Page text',
  type: 'document',
  fields: [
    defineField({ name: 'tagline', title: 'Tagline', type: 'text', rows: 2, description: 'The line under the big BHR title at the top of the page.' }),
    defineField({ name: 'whatWeDoIntro', title: 'What we do: intro', type: 'text', rows: 3, description: 'Text beside the "What we do" heading.' }),
    defineField({ name: 'aboutText', title: 'About us', type: 'text', rows: 8, description: 'Leave an empty line between paragraphs.' }),
    defineField({ name: 'boardIntro', title: 'Leadership Board: intro', type: 'text', rows: 2 }),
    defineField({ name: 'eventsIntro', title: 'Events: intro', type: 'text', rows: 2 }),
    defineField({ name: 'contactEmail', title: 'Contact email', type: 'string', validation: (r) => r.email() }),
    defineField({ name: 'linkedinUrl', title: 'LinkedIn group link', type: 'url', validation: (r) => r.uri({ scheme: ['https'] }) }),
  ],
  preview: { prepare: () => ({ title: 'Page text' }) },
});
