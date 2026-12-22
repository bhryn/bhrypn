import { lazy, Suspense } from 'react';
import { SANITY_PROJECT_ID } from '@/site-config';

const StudioApp = lazy(() => import('./StudioApp'));

export function StudioPage() {
  if (!SANITY_PROJECT_ID) {
    return <main className="shell page-intro"><h1>Editing isn't set up yet</h1><p>Add the Sanity project ID to src/site-config.ts and redeploy. See docs/editing-the-site.md.</p></main>;
  }
  return <Suspense fallback={<p className="shell py-16 text-muted-foreground">Loading the editor…</p>}><StudioApp /></Suspense>;
}
