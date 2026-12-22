import { defineField, defineType } from 'sanity';

export const boardMember = defineType({
  name: 'boardMember',
  title: 'Board member',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Name', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'role', title: 'Role', type: 'string', description: 'For example: Chair, Events Lead.' }),
    defineField({ name: 'organisation', title: 'Organisation', type: 'string' }),
    defineField({ name: 'bio', title: 'Short bio', type: 'text', rows: 4, validation: (r) => r.max(400).warning('Keep it to two or three sentences.') }),
    defineField({ name: 'photo', title: 'Photo', type: 'image', options: { hotspot: true }, description: 'A head-and-shoulders photo works best. It is shown in landscape (4:3).' }),
    defineField({ name: 'order', title: 'Order on the page', type: 'number', description: 'Lower numbers come first. Leave blank to sort by name.' }),
  ],
  orderings: [{ title: 'Order on the page', name: 'order', by: [{ field: 'order', direction: 'asc' }, { field: 'name', direction: 'asc' }] }],
  preview: { select: { title: 'name', subtitle: 'role', media: 'photo' } },
});
