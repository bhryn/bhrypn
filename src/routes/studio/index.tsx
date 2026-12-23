import { createFileRoute } from '@tanstack/react-router';
import { StudioPage } from '@/studio/StudioPage';

export const Route = createFileRoute('/studio/')({
  ssr: false,
  head: () => ({ meta: [{ title: 'Edit the website — BHRYPN' }, { name: 'robots', content: 'noindex' }] }),
  component: StudioPage,
});
