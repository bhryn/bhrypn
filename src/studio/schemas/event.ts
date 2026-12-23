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
    defineField({
      name: 'startTime', title: 'Start time', type: 'string',
      description: 'Optional, 24-hour clock, e.g. 18:30. Leave empty for an all-day event in calendars.',
      validation: (r) => r.regex(/^([01]\d|2[0-3]):[0-5]\d$/, { name: 'time like 18:30' }),
    }),
    defineField({
      name: 'endTime', title: 'End time', type: 'string',
      description: 'Optional, e.g. 21:00. Without it, calendars show one hour.',
      validation: (r) => r.regex(/^([01]\d|2[0-3]):[0-5]\d$/, { name: 'time like 21:00' }),
      hidden: ({ document }) => !document?.['startTime'],
    }),
    defineField({
      name: 'timeZone', title: 'Time zone', type: 'string', initialValue: 'America/New_York',
      options: { list: [
        { title: 'New York (Eastern)', value: 'America/New_York' },
        { title: 'London', value: 'Europe/London' },
        { title: 'Chicago (Central)', value: 'America/Chicago' },
        { title: 'Los Angeles (Pacific)', value: 'America/Los_Angeles' },
        { title: 'Paris / Brussels / Geneva', value: 'Europe/Paris' },
        { title: 'Singapore / Hong Kong', value: 'Asia/Singapore' },
        { title: 'Sydney', value: 'Australia/Sydney' },
      ] },
      description: 'Where the start and end times are. For an online event, use the organisers\' time zone.',
      hidden: ({ document }) => !document?.['startTime'],
    }),
    defineField({ name: 'location', title: 'Location', type: 'string' }),
    defineField({ name: 'description', title: 'Description', type: 'text', rows: 4 }),
    defineField({ name: 'link', title: 'Sign-up or info link', type: 'url', validation: (r) => r.uri({ scheme: ['https'] }) }),
    defineField({
      name: 'showAs',
      title: 'Upcoming or past?',
      type: 'string',
      options: { list: [{ title: 'Upcoming', value: 'upcoming' }, { title: 'Past', value: 'past' }], layout: 'radio' },
      description: 'Only for an event without a date. Dated events move to Past by themselves the day after.',
      hidden: ({ document }) => Boolean(document?.['date']),
    }),
  ],
  orderings: [{ title: 'Date, newest first', name: 'dateDesc', by: [{ field: 'date', direction: 'desc' }] }],
  preview: { select: { title: 'title', subtitle: 'date' } },
});
