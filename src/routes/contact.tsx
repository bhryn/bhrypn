import { createFileRoute, redirect } from '@tanstack/react-router';

// The site is a single page now. Old links to /contact land on the Contact / Join Us section.
export const Route = createFileRoute('/contact')({
  beforeLoad: () => { throw redirect({ to: '/', hash: 'contact', statusCode: 301 }); },
});
