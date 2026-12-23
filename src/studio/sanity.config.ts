import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { SANITY_DATASET, SANITY_PROJECT_ID } from '@/site-config';
import { schemaTypes } from './schemas';

const SINGLETON = 'siteSettings';

export default defineConfig({
  name: 'bhrypn',
  title: 'BHRYPN website',
  projectId: SANITY_PROJECT_ID || 'not-set-up',
  dataset: SANITY_DATASET,
  basePath: '/studio',
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Website')
          .items([
            S.listItem().title('Page text').id(SINGLETON).child(S.document().schemaType(SINGLETON).documentId(SINGLETON).title('Page text')),
            S.divider(),
            S.documentTypeListItem('boardMember').title('Leadership Board'),
            S.documentTypeListItem('event').title('Events'),
          ]),
    }),
  ],
  schema: {
    types: schemaTypes,
    // There is only ever one "Page text" document, so it can't be created again or deleted.
    templates: (templates) => templates.filter(({ schemaType }) => schemaType !== SINGLETON),
  },
  document: {
    actions: (actions, { schemaType }) =>
      schemaType === SINGLETON ? actions.filter(({ action }) => action && ['publish', 'discardChanges', 'restore'].includes(action)) : actions,
  },
});
