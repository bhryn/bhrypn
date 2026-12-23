import { createFileRoute, redirect } from '@tanstack/react-router';

// The site is a single page now. Old links to /events land on the Events section.
export const Route = createFileRoute('/events')({
  beforeLoad: () => { throw redirect({ to: '/', hash: 'events', statusCode: 301 }); },
});
