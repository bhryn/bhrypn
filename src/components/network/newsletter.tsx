import { useId, useState } from 'react';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { signUp } from '@/content/mailerlite';

type Status = 'idle' | 'saving' | 'done' | 'error';

export function NewsletterForm({ className = '' }: { className?: string }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [note, setNote] = useState('');
  const noteId = useId();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const value = email.trim().toLowerCase().slice(0, 255);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setStatus('error');
      setNote('Enter a valid email address.');
      return;
    }
    setStatus('saving');
    setNote('');
    const result = await signUp({ data: { email: value } }).catch(() => ({ ok: false as const, reason: 'failed' as const }));
    if (!result.ok) {
      setStatus('error');
      setNote(result.reason === 'closed'
        ? "Sign-up isn't open yet. Email BHRYPN@gmail.com and we'll add you."
        : result.reason === 'invalid' ? 'Enter a valid email address.' : "That didn't work — please try again.");
      return;
    }
    setStatus('done');
    setNote("Almost done: check your inbox to confirm your email.");
    setEmail('');
  }

  return <div className={className}>
    {status === 'done' ? (
      <p className="newsletter-done" role="status"><Check size={18} aria-hidden="true" /> {note}</p>
    ) : (
      <>
        <form className="newsletter-form" onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            autoComplete="email"
            value={email}
            onChange={(e) => { setEmail(e.target.value); if (status === 'error') { setStatus('idle'); setNote(''); } }}
            placeholder="you@example.com"
            aria-label="Email address"
            aria-invalid={status === 'error' || undefined}
            aria-describedby={note ? noteId : undefined}
            required
          />
          <Button type="submit" className="pill" disabled={status === 'saving'}>{status === 'saving' ? 'Signing up…' : 'Sign up'}</Button>
        </form>
        {note && <p id={noteId} className="newsletter-error" role="alert">{note}</p>}
        <p className="newsletter-fine">We only use your email to send BHRYPN news. You can unsubscribe at any time.</p>
      </>
    )}
  </div>;
}
