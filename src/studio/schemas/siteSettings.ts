import { defineField, defineType } from 'sanity';

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Page text',
  type: 'document',
  fields: [
    defineField({ name: 'tagline', title: 'Tagline', type: 'text', rows: 2, description: 'The line under the big BHR title at the top of the page.' }),
    defineField({ name: 'whatWeDoIntro', title: 'About us: what we do line', type: 'text', rows: 3, description: 'Short line in the About us section, above the Speaker Series, social events and resources cards.' }),
    defineField({ name: 'aboutText', title: 'About us', type: 'text', rows: 8, description: 'Leave an empty line between paragraphs.' }),
    defineField({ name: 'boardIntro', title: 'Leadership Board: intro', type: 'text', rows: 2 }),
    defineField({ name: 'eventsIntro', title: 'Events: intro', type: 'text', rows: 2 }),
    defineField({ name: 'joinIntro', title: 'Join us: intro', type: 'text', rows: 2, description: 'Text above the email sign-up box.' }),
    defineField({
      name: 'aboutImage', title: 'About us photo', type: 'image', options: { hotspot: true },
      description: 'Shown beside the About us text, in landscape (4:3).',
      fields: [defineField({ name: 'alt', title: 'Describe the photo', type: 'string', description: 'For people using screen readers.' })],
    }),
    defineField({
      name: 'contactImage', title: 'Join us photo', type: 'image', options: { hotspot: true },
      description: 'Shown beside the contact details, in portrait (4:5). Use a different photo from the About us one.',
      fields: [defineField({ name: 'alt', title: 'Describe the photo', type: 'string', description: 'For people using screen readers.' })],
    }),
    defineField({ name: 'contactEmail', title: 'Contact email', type: 'string', validation: (r) => r.email() }),
    defineField({ name: 'linkedinUrl', title: 'LinkedIn group link', type: 'url', validation: (r) => r.uri({ scheme: ['https'] }) }),
  ],
  preview: { prepare: () => ({ title: 'Page text' }) },
});
