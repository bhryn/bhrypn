import { defineField, defineType } from 'sanity';

export const event = defineType({
  name: 'event',
  title: 'Event',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Title', type: 'string', validation: (r) => r.required() }),
    defineField({
      name: 'type',
      title: 'Type',
      type: 'string',
      options: { list: ['Speaker Series', 'Community & social', 'Conference presence'] },
      description: 'Used for the category filter on the site.',
    }),
    defineField({ name: 'date', title: 'Date', type: 'date', description: 'Events move to "Past events" by themselves once this date has gone by.' }),
    defineField({ name: 'location', title: 'Location', type: 'string' }),
    defineField({ name: 'description', title: 'Description', type: 'text', rows: 4 }),
    defineField({ name: 'link', title: 'Sign-up or info link', type: 'url', validation: (r) => r.uri({ scheme: ['https'] }) }),
    defineField({
      name: 'showAs',
      title: 'Show as (optional)',
      type: 'string',
      options: { list: [{ title: 'Upcoming', value: 'upcoming' }, { title: 'Past', value: 'past' }], layout: 'radio' },
      description: 'Only needed for an event without a date, or to override the date.',
    }),
  ],
  orderings: [{ title: 'Date, newest first', name: 'dateDesc', by: [{ field: 'date', direction: 'desc' }] }],
  preview: { select: { title: 'title', subtitle: 'date' } },
});
