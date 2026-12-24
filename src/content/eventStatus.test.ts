import { describe, expect, it } from 'vitest';
import { eventStatus } from './sanity';

describe('eventStatus', () => {
  const at = (iso: string) => new Date(iso);
  it('keeps an event upcoming on its own day in New York', () => {
    expect(eventStatus('', '2025-11-05', at('2025-11-05T23:30:00Z'))).toBe('Upcoming');
  });
  it('moves a dated event to past the day after', () => {
    expect(eventStatus('', '2025-11-05', at('2025-11-06T05:30:00Z'))).toBe('Past');
  });
  it('ignores "show as" when the event has a date', () => {
    expect(eventStatus('upcoming', '2025-11-05', at('2026-12-23T12:00:00Z'))).toBe('Past');
  });
  it('uses "show as" for undated events', () => {
    expect(eventStatus('past', '', at('2026-12-23T12:00:00Z'))).toBe('Past');
    expect(eventStatus('', '', at('2026-12-23T12:00:00Z'))).toBe('Upcoming');
  });
});

import { formatTimes } from './sanity';
describe('event times on cards', () => {
  it('formats start and end in the event time zone', () => {
    expect(formatTimes('18:00', '19:00', 'America/New_York')).toBe('6–7pm ET');
    expect(formatTimes('18:30', '21:00', 'Europe/London')).toBe('6:30–9pm UK time');
    expect(formatTimes('11:30', '13:00', '')).toBe('11:30am–1pm ET');
    expect(formatTimes('17:30', '', 'America/New_York')).toBe('5:30pm ET');
    expect(formatTimes('', '', '')).toBe('');
  });
});
