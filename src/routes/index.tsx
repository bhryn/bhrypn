import { createFileRoute, Link } from '@tanstack/react-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarPlus, Mail, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { pageHead } from '@/components/network/site';
import { NewsletterForm } from '@/components/network/newsletter';
import { getSiteContent } from '@/content/sanity';
import type { BoardMember, EventItem, SiteContent } from '@/content/defaults';

export const Route = createFileRoute('/')({ head: () => pageHead('Business and Human Rights Young Professionals Network', 'A community for emerging professionals connecting business and human rights through programming, social events and shared resources.'), loader: () => getSiteContent(), component: Index });
const topics = ['Human rights', 'Responsible business', 'Community', 'Due diligence', 'Shared learning', 'Corporate accountability'];
function Index() {
 const content = Route.useLoaderData();
 const { settings } = content;
 return <main id="main"><section className="hero" id="home"><div className="hero-pane one" /><div className="hero-pane two" /><div className="shell hero-content"><p className="eyebrow"><span className="status-dot" />Business and human rights</p><h1 className="hero-title">BHR<span className="hero-subtitle">Young Professionals Network</span></h1><p className="hero-description">{settings.tagline}</p><div className="hero-signup mt-8"><p className="hero-signup-label">Get event invites and news by email</p><NewsletterForm /></div><div className="mt-6 flex flex-wrap gap-3"><Button asChild variant="outline" className="pill pill-outline"><Link to="/" activeOptions={{ includeHash: true }} hash="events">See our events</Link></Button></div><div className="values-grid">{[['Connect','Find your community'],['Learn','Exchange perspectives'],['Share','Build collective knowledge'],['Grow','Move forward together']].map(([title,caption])=><div key={title}><div className="value-title">{title}</div><p className="value-caption">{caption}</p></div>)}</div></div></section><div className="topic-band" aria-hidden="true"><div className="topic-track">{[...topics,...topics].map((topic,i)=><span className="topic-item" key={i}>{topic}<span className="text-primary">/</span></span>)}</div></div><section id="about" className="shell section about-section"><span id="programming" className="anchor-alias" aria-hidden="true" /><div className="about-layout"><div><img src={settings.aboutImage} className="community-photo" alt={settings.aboutImageAlt} width={1200} height={900} loading="lazy" decoding="async" /></div><div className="about-copy"><p className="eyebrow">About us</p><h2 className="section-title mt-4">About us</h2>{settings.about.map((para, i) => <p key={i}>{para}</p>)}<Button asChild variant="link" className="mt-5 p-0"><Link to="/" activeOptions={{ includeHash: true }} hash="join">Sign up <ArrowUpRight /></Link></Button></div></div><h3 className="what-we-do-heading">What we do</h3><p className="section-intro what-we-do-intro">{settings.whatWeDoIntro}</p><div className="activity-grid">{[['Speaker Series','Conversations and learning opportunities that bring business and human rights into focus — and bring different perspectives together.'],['Community & social','Social events to meet other professionals and exchange experiences.'],['Resources','Ideas, knowledge and perspectives to support your journey in business and human rights.']].map(([title,copy])=><article className="activity-card" key={title}><div className="activity-mark" /><h3>{title}</h3><p>{copy}</p></article>)}</div></section><EventsSection content={content} /><section id="leadership" className="board-section"><div className="shell section"><div className="section-heading"><div><p className="eyebrow mb-4">Get to know us</p><h2 className="section-title">Leadership <span className="text-primary">Board</span></h2></div><p className="section-intro">{settings.boardIntro}{!content.fromCms && <><br />Board profiles will be added soon.</>}</p></div><BoardRow board={content.board} /></div></section><JoinSection content={content} /></main>;
}

function BoardCard({ m, i }: { m: BoardMember; i: number }) {
  return <article className="board-card">
    {m.photo
      ? <img src={m.photo} alt={m.name} className="portrait-placeholder w-full object-cover" loading="lazy" decoding="async" referrerPolicy="no-referrer" />
      : <div className="portrait-placeholder" role="img" aria-label="Board portrait to be provided"><span>{String(i + 1).padStart(2, '0')}</span></div>}
    {m.name ? <>
      <h3>{m.name}</h3>
      <p>{[m.role, m.organisation].filter(Boolean).join(' · ')}</p>
      {m.bio && <p className="board-bio">{m.bio}</p>}
    </> : <>
      <h3>Board member</h3><p>Job title · Organisation</p><p>Headshot, name and biography to follow.</p><span className="draft-label mt-4">Profile coming soon</span>
    </>}
  </article>;
}

// A row of board cards that scrolls sideways (swipe on a phone, arrows or keyboard on a computer).
// It never moves by itself.
function BoardRow({ board }: { board: BoardMember[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
  }, []);
  useEffect(() => {
    update();
    const el = track.current;
    if (!el) return;
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { el.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, [update]);
  const page = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector('li');
    const step = card ? card.getBoundingClientRect().width + 20 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  const scrollable = !(edges.start && edges.end);
  return <div className="board-row">
    <ul ref={track} className="board-track" tabIndex={0} aria-label={`Leadership board, ${board.length} members. Scroll sideways to see them all.`}>
      {board.map((m, i) => <li key={i}><BoardCard m={m} i={i} /></li>)}
    </ul>
    {scrollable && <div className="board-controls">
      <span className="board-hint" aria-hidden="true">Swipe to see all {board.length}</span>
      <div className="flex gap-2">
        <Button type="button" variant="outline" size="icon" aria-label="Previous board members" disabled={edges.start} onClick={() => page(-1)}><ArrowLeft /></Button>
        <Button type="button" variant="outline" size="icon" aria-label="Next board members" disabled={edges.end} onClick={() => page(1)}><ArrowRight /></Button>
      </div>
    </div>}
  </div>;
}

const RECENT_PAST_LIMIT = 3;

function EventCard({ e, content, past }: { e: EventItem; content: SiteContent; past: boolean }) {
  return <article className={past ? 'event-card event-card--past' : 'event-card'}>
    <div className="flex items-center justify-between gap-3">
      <p className="eyebrow">{e.type}</p>
      {past && content.fromCms && <span className="past-label">Past event</span>}
    </div>
    <h3>{e.title}</h3>
    <p>{e.description}</p>
    <div className="mt-7 flex items-center justify-between gap-3">
      {content.fromCms
        ? (!past ? <span className="flex flex-wrap gap-4">
            {e.link && <a className="contact-link" href={e.link} target="_blank" rel="noreferrer">Details <ArrowUpRight size={16} /></a>}
            {e.id && e.isoDate && <a className="contact-link" href={`/events.ics?event=${encodeURIComponent(e.id)}`} download="bhrypn-event.ics">Add to calendar <CalendarPlus size={16} aria-hidden="true" /></a>}
          </span> : <span />)
        : <span className="draft-label">Sample event</span>}
      <span className="text-xs text-muted-foreground">{content.fromCms ? [e.date, e.time, e.location].filter(Boolean).join(' · ') : (past ? 'Archive preview' : 'Date & location to follow')}</span>
    </div>
  </article>;
}

function EventsSection({ content }: { content: SiteContent }) {
  const [tab, setTab] = useState<EventItem['status']>('Upcoming');
  const [filter, setFilter] = useState('All events');
  const categories = ['All events', ...Array.from(new Set(content.events.map((e) => e.type).filter(Boolean)))];
  const matches = (e: EventItem) => filter === 'All events' || filter === e.type;
  const shown = content.events.filter((e) => e.status === tab && matches(e));
  // With nothing coming up, show the most recent past events instead of an empty space.
  // Past events are already sorted newest first.
  const recentPast = tab === 'Upcoming' && shown.length === 0
    ? content.events.filter((e) => e.status === 'Past' && matches(e)).slice(0, RECENT_PAST_LIMIT)
    : [];
  return <section id="events" className="shell section">
    <div className="section-heading"><h2 className="section-title">Events</h2><p className="section-intro">{content.settings.eventsIntro}</p></div>
    <CalendarSubscribe />
    <div className="event-tabs" role="group" aria-label="Show upcoming or past events">
      <Button type="button" aria-pressed={tab === 'Upcoming'} variant={tab === 'Upcoming' ? 'default' : 'ghost'} onClick={() => setTab('Upcoming')}>Upcoming events</Button>
      <Button type="button" aria-pressed={tab === 'Past'} variant={tab === 'Past' ? 'default' : 'ghost'} onClick={() => setTab('Past')}>Past events</Button>
    </div>
    <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
      <p className="text-sm text-muted-foreground">{content.fromCms ? '' : 'Illustrative entries · event details to be confirmed'}</p>
      <label className="text-sm text-muted-foreground">Category <select aria-label="Event category" value={filter} onChange={(e) => setFilter(e.target.value)} className="ml-3 rounded-md border border-border bg-secondary p-2 text-foreground">{categories.map((c) => <option key={c}>{c}</option>)}</select></label>
    </div>
    <div className="activity-grid">{shown.map((e, i) => <EventCard key={`${e.title}-${i}`} e={e} content={content} past={tab === 'Past'} />)}</div>
    {shown.length === 0 && <p className={recentPast.length ? 'pb-8 text-muted-foreground' : 'py-16 text-muted-foreground'}>{tab === 'Upcoming' ? 'No upcoming events yet. Check back soon.' : 'No past events yet.'}</p>}
    {recentPast.length > 0 && <>
      <h3 className="recent-past-heading">Recent events</h3>
      <div className="activity-grid">{recentPast.map((e, i) => <EventCard key={`${e.title}-${i}`} e={e} content={content} past />)}</div>
      <Button type="button" variant="link" className="mt-6 p-0" onClick={() => setTab('Past')}>See all past events</Button>
    </>}
  </section>;
}

function JoinSection({ content }: { content: SiteContent }) {
  const { email, linkedin, joinIntro, contactImage, contactImageAlt } = content.settings;
  return <section id="join" className="shell section">
    <span id="contact" className="anchor-alias" aria-hidden="true" />
    <div className="join-signup">
      <h2 className="section-title">Join <span className="text-primary">us</span></h2>
      <p className="section-intro mt-5">{joinIntro}</p>
      <NewsletterForm className="mt-8" />
    </div>
    <div className="contact-layout">
      <div>
        <div className="contact-item">
          <Mail className="text-primary mb-5" size={26} />
          <h3>Email us</h3>
          <p>For membership enquiries, collaborations and general questions.</p>
          <a className="contact-link mt-4" href={`mailto:${email}`}>{email} <ArrowUpRight size={16} /></a>
        </div>
        {linkedin && <div className="contact-item">
          <Linkedin className="text-primary mb-5" size={26} />
          <h3>Find our community on LinkedIn</h3>
          <p>Keep the conversation going and connect with fellow professionals.</p>
          <a className="contact-link mt-4" href={linkedin} target="_blank" rel="noreferrer">Join the LinkedIn group <ArrowUpRight size={16} /></a>
        </div>}
      </div>
      <img src={contactImage} width={1000} height={1250} alt={contactImageAlt} className="contact-image" loading="lazy" decoding="async" />
    </div>
  </section>;
}

// "Subscribe to our calendar": the feed at /events.ics, built from the events in Sanity.
const FEED_HTTPS = 'https://bhrypn.vercel.app/events.ics';
const FEED_WEBCAL = FEED_HTTPS.replace(/^https:/, 'webcal:');
function CalendarSubscribe() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(FEED_HTTPS); setCopied(true); setTimeout(() => setCopied(false), 2500); } catch { /* the link is shown below to copy by hand */ }
  };
  return <details className="calendar-subscribe">
    <summary><CalendarPlus size={18} aria-hidden="true" /> Subscribe to our calendar</summary>
    <p className="calendar-note">New events show up in your calendar by themselves. Google can take up to a day to pick them up.</p>
    <div className="calendar-options">
      <a className="contact-link" href={`https://calendar.google.com/calendar/render?cid=${encodeURIComponent(FEED_WEBCAL)}`} target="_blank" rel="noreferrer">Google Calendar <ArrowUpRight size={16} /></a>
      <a className="contact-link" href={FEED_WEBCAL}>Apple Calendar <ArrowUpRight size={16} /></a>
      <a className="contact-link" href={`https://outlook.live.com/calendar/0/addfromweb?url=${encodeURIComponent(FEED_HTTPS)}&name=${encodeURIComponent('BHRYPN events')}`} target="_blank" rel="noreferrer">Outlook <ArrowUpRight size={16} /></a>
      <button type="button" className="contact-link calendar-copy" onClick={copy}>{copied ? 'Link copied' : 'Copy link'}</button>
    </div>
    <p className="calendar-url">{FEED_HTTPS}</p>
  </details>;
}
