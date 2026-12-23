import { describe, expect, it } from 'vitest';
import { buildCalendar, fold, zonedToUtc } from './ics';

const now = new Date('2026-12-23T12:00:00Z');

describe('calendar feed', () => {
  it('turns a New York evening into UTC, across daylight saving', () => {
    expect(zonedToUtc('2026-11-05', '18:30', 'America/New_York').toISOString()).toBe('2026-11-05T23:30:00.000Z');
    expect(zonedToUtc('2026-07-01', '18:30', 'America/New_York').toISOString()).toBe('2026-07-01T22:30:00.000Z');
    expect(zonedToUtc('2026-11-19', '18:30', 'Europe/London').toISOString()).toBe('2026-11-19T18:30:00.000Z');
  });

  it('writes timed, all-day and undated events correctly', () => {
    const ics = buildCalendar([
      { id: 'abc', title: 'Drinks, London; all welcome', date: '2026-11-19', startTime: '18:30', endTime: '21:00', timeZone: 'Europe/London', location: 'Clerk & Well', link: 'https://example.org/x' },
      { id: 'def', title: 'Webinar', date: '2026-03-03' },
      { id: 'ghi', title: 'No date yet', date: '' },
    ], now);
    expect(ics).toContain('UID:abc@bhrypn.vercel.app');
    expect(ics).toContain('DTSTART:20261119T183000Z');
    expect(ics).toContain('DTEND:20261119T210000Z');
    expect(ics).toContain('SUMMARY:Drinks\\, London\\; all welcome');
    expect(ics).toContain('DTSTART;VALUE=DATE:20260303');
    expect(ics).toContain('DTEND;VALUE=DATE:20260304');
    expect(ics).not.toContain('No date yet');
    expect(ics.split('\r\n').every((l) => new TextEncoder().encode(l).length <= 75)).toBe(true);
    expect(ics.endsWith('END:VCALENDAR\r\n')).toBe(true);
  });

  it('folds long lines', () => {
    expect(fold('x'.repeat(160)).split('\r\n ').map((p) => p.length)).toEqual([75, 74, 11]);
  });
});
