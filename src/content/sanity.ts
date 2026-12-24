import { createServerFn } from '@tanstack/react-start';
import { SANITY_DATASET, SANITY_PROJECT_ID } from '@/site-config';
import { defaultContent, defaultSettings, type BoardMember, type EventItem, type Settings, type SiteContent } from './defaults';

// Reads published content from Sanity's public API. No token and no extra packages:
// the dataset is public, so this is a plain HTTPS request.
const API_VERSION = 'v2025-02-19';
const CACHE_MS = 60_000;
let cache: { at: number; content: SiteContent } | undefined;

const QUERY = `{
  "settings": *[_id == "siteSettings"][0]{tagline, whatWeDoIntro, aboutText, boardIntro, eventsIntro, joinIntro, contactEmail, linkedinUrl, "aboutImage": aboutImage.asset._ref, "aboutImageAlt": aboutImage.alt, "contactImage": contactImage.asset._ref, "contactImageAlt": contactImage.alt},
  "events": *[_type == "event" && defined(title)]{_id, title, type, date, startTime, endTime, timeZone, location, description, link, showAs},
  "board": *[_type == "boardMember" && defined(name)] | order(coalesce(order, 999) asc, name asc){name, role, organisation, bio, "photo": photo.asset._ref}
}`;

type Raw = {
  settings?: Partial<Record<'tagline' | 'whatWeDoIntro' | 'aboutText' | 'boardIntro' | 'eventsIntro' | 'joinIntro' | 'contactEmail' | 'linkedinUrl' | 'aboutImage' | 'aboutImageAlt' | 'contactImage' | 'contactImageAlt', string | null>> | null;
  events?: Array<Partial<Record<'_id' | 'title' | 'type' | 'date' | 'startTime' | 'endTime' | 'timeZone' | 'location' | 'description' | 'link' | 'showAs', string | null>>>;
  board?: Array<Partial<Record<'name' | 'role' | 'organisation' | 'bio' | 'photo', string | null>>>;
};

export function config() {
  const projectId = SANITY_PROJECT_ID.trim();
  const dataset = (SANITY_DATASET || 'production').trim();
  return /^[a-z0-9]{6,12}$/.test(projectId) && /^[a-z0-9_-]{1,64}$/.test(dataset) ? { projectId, dataset } : null;
}

export function safeLink(value: string | null | undefined): string {
  try {
    const url = new URL(value ?? '');
    return url.protocol === 'https:' ? url.toString() : '';
  } catch {
    return '';
  }
}

/** Sanity image refs look like image-<id>-<width>x<height>-<format>. */
export function imageUrl(ref: string | null | undefined, projectId: string, dataset: string, size = 'w=800&h=600'): string {
  const m = (ref ?? '').match(/^image-([a-f0-9]+)-(\d+x\d+)-(\w+)$/);
  if (!m) return '';
  return `https://cdn.sanity.io/images/${projectId}/${dataset}/${m[1]}-${m[2]}.${m[3]}?${size}&fit=crop&auto=format`;
}

export function eventStatus(showAs: string, date: string, today = new Date()): EventItem['status'] {
  // A dated event moves to Past by itself the day after its date. "Show as" only matters for undated events.
  if (/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    // Count days in New York time (the group's westernmost city), so an evening event there
    // doesn't flip to Past while it's still on. London events flip at 5am the next morning.
    const todayIso = today.toLocaleDateString('en-CA', { timeZone: 'America/New_York' });
    return date < todayIso ? 'Past' : 'Upcoming';
  }
  return showAs === 'past' ? 'Past' : 'Upcoming';
}

const ZONE_LABELS: Record<string, string> = {
  'America/New_York': 'ET', 'America/Chicago': 'CT', 'America/Los_Angeles': 'PT', 'Europe/London': 'UK time',
  'Europe/Paris': 'CET', 'Asia/Singapore': 'SGT', 'Australia/Sydney': 'Sydney time',
};

function clock(t: string): string {
  const [h = 0, m = 0] = t.split(':').map(Number);
  const hour = h % 12 || 12;
  return `${hour}${m ? `:${String(m).padStart(2, '0')}` : ''}${h < 12 ? 'am' : 'pm'}`;
}

/** "6:30–9pm UK time" from the event's start/end time fields, or '' when there is no start time. */
export function formatTimes(start: string, end: string, timeZone: string): string {
  const ok = (t: string) => /^([01]\d|2[0-3]):[0-5]\d$/.test(t);
  if (!ok(start)) return '';
  const zone = ZONE_LABELS[timeZone || 'America/New_York'] ?? '';
  let range = clock(start);
  if (ok(end)) {
    const a = clock(start), b = clock(end);
    const sameHalf = a.slice(-2) === b.slice(-2);
    range = `${sameHalf ? a.slice(0, -2) : a}–${b}`;
  }
  return zone ? `${range} ${zone}` : range;
}

export function formatDate(date: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return date;
  return new Date(`${date}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

export function buildContent(raw: Raw, projectId: string, dataset: string, today = new Date()): SiteContent {
  const s = raw.settings ?? {};
  const pick = (v: string | null | undefined, fallback: string) => (v && v.trim() ? v.trim() : fallback);
  const settings: Settings = {
    tagline: pick(s.tagline, defaultSettings.tagline),
    whatWeDoIntro: pick(s.whatWeDoIntro, defaultSettings.whatWeDoIntro),
    about: s.aboutText?.trim() ? s.aboutText.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean) : defaultSettings.about,
    boardIntro: pick(s.boardIntro, defaultSettings.boardIntro),
    eventsIntro: pick(s.eventsIntro, defaultSettings.eventsIntro),
    joinIntro: pick(s.joinIntro, defaultSettings.joinIntro),
    aboutImage: imageUrl(s.aboutImage, projectId, dataset, 'w=1200&h=900') || defaultSettings.aboutImage,
    aboutImageAlt: s.aboutImage ? pick(s.aboutImageAlt, 'Photo of the community') : defaultSettings.aboutImageAlt,
    contactImage: imageUrl(s.contactImage, projectId, dataset, 'w=1000&h=1250') || defaultSettings.contactImage,
    contactImageAlt: s.contactImage ? pick(s.contactImageAlt, 'Photo of the community') : defaultSettings.contactImageAlt,
    email: pick(s.contactEmail, defaultSettings.email),
    linkedin: s.linkedinUrl === undefined || s.linkedinUrl === null ? defaultSettings.linkedin : safeLink(s.linkedinUrl),
  };

  const events: EventItem[] = (raw.events ?? []).map((e) => ({
    id: e._id ?? '',
    isoDate: /^\d{4}-\d{2}-\d{2}$/.test(e.date ?? '') ? e.date ?? '' : '',
    startTime: e.startTime ?? '',
    endTime: e.endTime ?? '',
    timeZone: e.timeZone ?? '',
    time: formatTimes(e.startTime ?? '', e.endTime ?? '', e.timeZone ?? ''),
    title: e.title ?? '',
    type: e.type ?? '',
    date: e.date ?? '',
    location: e.location ?? '',
    description: e.description ?? '',
    link: safeLink(e.link),
    status: eventStatus(e.showAs ?? '', e.date ?? '', today),
  }));
  // Upcoming: soonest first. Past: most recent first. Undated events go last.
  const key = (e: EventItem) => e.date || (e.status === 'Upcoming' ? '9999' : '0000');
  events.sort((a, b) => a.status !== b.status ? (a.status === 'Upcoming' ? -1 : 1)
    : a.status === 'Upcoming' ? key(a).localeCompare(key(b)) : key(b).localeCompare(key(a)));
  for (const e of events) e.date = formatDate(e.date);

  const board: BoardMember[] = (raw.board ?? []).map((m) => ({
    name: m.name ?? '',
    role: m.role ?? '',
    organisation: m.organisation ?? '',
    bio: m.bio ?? '',
    photo: imageUrl(m.photo, projectId, dataset),
  }));

  return { fromCms: true, settings, events, board: board.length ? board : defaultContent.board };
}

export async function loadSiteContent(): Promise<SiteContent> {
  const cfg = config();
  if (!cfg) return defaultContent;
  if (cache && Date.now() - cache.at < CACHE_MS) return cache.content;
  try {
    const url = `https://${cfg.projectId}.apicdn.sanity.io/${API_VERSION}/data/query/${cfg.dataset}?perspective=published&query=${encodeURIComponent(QUERY)}`;
    const res = await fetch(url, { headers: { accept: 'application/json' } });
    if (!res.ok) throw new Error(`Sanity answered HTTP ${res.status}`);
    const body = (await res.json()) as { result?: Raw };
    const content = buildContent(body.result ?? {}, cfg.projectId, cfg.dataset);
    cache = { at: Date.now(), content };
    return content;
  } catch (error) {
    console.error('[content] Could not read content from Sanity:', error);
    return cache?.content ?? defaultContent;
  }
}

export const getSiteContent = createServerFn({ method: 'GET' }).handler(() => loadSiteContent());
