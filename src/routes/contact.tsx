import { createFileRoute, redirect } from '@tanstack/react-router';

// The site is a single page now. Old links to /contact land on the Join us section, which starts with the sign-up.
export const Route = createFileRoute('/contact')({
  beforeLoad: () => { throw redirect({ to: '/', hash: 'join', statusCode: 301 }); },
});
