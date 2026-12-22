import { Studio } from 'sanity';
import config from './sanity.config';

// The editing Studio, loaded only in the browser on /studio.
export default function StudioApp() {
  return <div style={{ height: '100vh', maxHeight: '100dvh', overscrollBehavior: 'none' }}><Studio config={config} /></div>;
}
