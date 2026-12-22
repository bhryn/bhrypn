import { createFileRoute } from '@tanstack/react-router';
import { StudioPage } from '@/studio/StudioPage';

// The Studio has its own pages under /studio/... and handles them itself.
export const Route = createFileRoute('/studio/$')({
  ssr: false,
  head: () => ({ meta: [{ title: 'Edit the website — BHRYPN' }, { name: 'robots', content: 'noindex' }] }),
  component: StudioPage,
});
