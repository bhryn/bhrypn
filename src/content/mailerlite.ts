import { createServerFn } from '@tanstack/react-start';
import { MAILERLITE_FORM } from '@/site-config';

/** Finds the account and form numbers in a MailerLite embedded form's HTML code or its form link. */
export function mailerliteFormIds(value: string): { account: string; form: string } | null {
  if (!/mailerlite\.(?:com|io)/i.test(value)) return null;
  const m = value.match(/\/(\d{3,})\/forms\/(\d{3,})/);
  return m && m[1] && m[2] ? { account: m[1], form: m[2] } : null;
}

export type SignUpResult = { ok: true } | { ok: false; reason: 'invalid' | 'closed' | 'failed' };

// Runs on the server, so the visitor's browser never talks to MailerLite directly
// and there is no API key anywhere: this is the same request MailerLite's own embed makes.
export const signUp = createServerFn({ method: 'POST' })
  .inputValidator((data: { email: string }) => ({ email: String(data?.email ?? '').trim().toLowerCase().slice(0, 255) }))
  .handler(async ({ data }): Promise<SignUpResult> => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return { ok: false, reason: 'invalid' };
    const ids = mailerliteFormIds(process.env['MAILERLITE_FORM'] || MAILERLITE_FORM);
    if (!ids) return { ok: false, reason: 'closed' };
    try {
      const res = await fetch(`https://assets.mailerlite.com/jsonp/${ids.account}/forms/${ids.form}/subscribe`, {
        method: 'POST',
        headers: { 'content-type': 'application/x-www-form-urlencoded', accept: 'application/json' },
        body: new URLSearchParams({ 'fields[email]': data.email, 'ml-submit': '1', anticsrf: 'true' }),
      });
      const body = (await res.json().catch(() => ({}))) as { success?: boolean };
      if (res.ok && body.success !== false) return { ok: true };
      console.error('[signup] MailerLite refused the sign-up:', res.status, body);
      return { ok: false, reason: 'failed' };
    } catch (error) {
      console.error('[signup] Could not reach MailerLite:', error);
      return { ok: false, reason: 'failed' };
    }
  });
