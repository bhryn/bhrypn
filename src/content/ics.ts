// Builds iCalendar (.ics) files from the events in Sanity, for the "Subscribe to our calendar"
// feed at /events.ics and for one event at /events.ics?event=<id>.

export type CalendarEvent = {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  startTime?: string; // HH:MM, local to timeZone
  endTime?: string; // HH:MM
  timeZone?: string; // IANA name, e.g. America/New_York
  location?: string;
  description?: string;
  link?: string;
};

export const CALENDAR_NAME = 'BHRYPN events';
const HOST = 'bhrypn.vercel.app';
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;

/** Escape text for an iCalendar TEXT value. */
export function escapeText(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
}

/** Fold a content line to 75 octets, as RFC 5545 asks, without splitting a character. */
export function fold(line: string): string {
  const enc = new TextEncoder();
  const out: string[] = [];
  let current = '';
  let size = 0;
  for (const ch of line) {
    const n = enc.encode(ch).length;
    const limit = out.length === 0 ? 75 : 74; // continuation lines start with a space
    if (size + n > limit) { out.push(current); current = ''; size = 0; }
    current += ch;
    size += n;
  }
  out.push(current);
  return out.join('\r\n ');
}

/** Offset of a time zone from UTC, in minutes, at a given instant. */
function offsetMinutes(timeZone: string, at: Date): number {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' }).formatToParts(at);
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  const asUtc = Date.UTC(get('year'), get('month') - 1, get('day'), get('hour'), get('minute'), get('second'));
  return Math.round((asUtc - at.getTime()) / 60000);
}

/** The UTC instant for a wall-clock date and time in a time zone. */
export function zonedToUtc(date: string, time: string, timeZone: string): Date {
  const [y = 0, m = 1, d = 1] = date.split('-').map(Number);
  const [hh = 0, mm = 0] = time.split(':').map(Number);
  const guess = Date.UTC(y, m - 1, d, hh, mm);
  let utc = guess - offsetMinutes(timeZone, new Date(guess)) * 60000;
  utc = guess - offsetMinutes(timeZone, new Date(utc)) * 60000; // second pass settles DST edges
  return new Date(utc);
}

const stamp = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
const compactDate = (date: string) => date.replace(/-/g, '');
function nextDay(date: string): string {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
}

function validZone(tz: string | undefined): string {
  if (!tz) return 'America/New_York';
  try { new Intl.DateTimeFormat('en-US', { timeZone: tz }); return tz; } catch { return 'America/New_York'; }
}

export function eventLines(e: CalendarEvent, now: Date): string[] {
  if (!DATE.test(e.date)) return [];
  const lines = ['BEGIN:VEVENT', `UID:${e.id.replace(/[^\w.-]/g, '')}@${HOST}`, `DTSTAMP:${stamp(now)}`];
  if (e.startTime && TIME.test(e.startTime)) {
    const tz = validZone(e.timeZone);
    const start = zonedToUtc(e.date, e.startTime, tz);
    let end = e.endTime && TIME.test(e.endTime) ? zonedToUtc(e.date, e.endTime, tz) : new Date(start.getTime() + 60 * 60000);
    if (end <= start) end = new Date(end.getTime() + 24 * 60 * 60000); // ends after midnight
    lines.push(`DTSTART:${stamp(start)}`, `DTEND:${stamp(end)}`);
  } else {
    lines.push(`DTSTART;VALUE=DATE:${compactDate(e.date)}`, `DTEND;VALUE=DATE:${compactDate(nextDay(e.date))}`);
  }
  lines.push(`SUMMARY:${escapeText(e.title)}`);
  if (e.location) lines.push(`LOCATION:${escapeText(e.location)}`);
  const description = [e.description, e.link ? `More details: ${e.link}` : ''].filter(Boolean).join('\n\n');
  if (description) lines.push(`DESCRIPTION:${escapeText(description)}`);
  if (e.link) lines.push(`URL:${e.link}`);
  lines.push('END:VEVENT');
  return lines;
}

export function buildCalendar(events: CalendarEvent[], now = new Date()): string {
  const lines = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//BHRYPN//Events//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    `X-WR-CALNAME:${CALENDAR_NAME}`, 'X-WR-CALDESC:Events from the Business and Human Rights Young Professionals Network',
    'REFRESH-INTERVAL;VALUE=DURATION:PT6H', 'X-PUBLISHED-TTL:PT6H',
    ...events.flatMap((e) => eventLines(e, now)),
    'END:VCALENDAR',
  ];
  return lines.map(fold).join('\r\n') + '\r\n';
}
