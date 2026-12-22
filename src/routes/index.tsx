import { createFileRoute, Link } from '@tanstack/react-router';
import { useState } from 'react';
import { ArrowUpRight, Mail, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { JoinBand, pageHead } from '@/components/network/site';
import community from '@/assets/community.jpg';
import { getSiteContent } from '@/content/sanity';
import type { BoardMember, EventItem, SiteContent } from '@/content/defaults';

export const Route = createFileRoute('/')({ head: () => pageHead('Business and Human Rights Young Professionals Network', 'A community for emerging professionals connecting business and human rights through programming, social events and shared resources.'), loader: () => getSiteContent(), component: Index });
const topics = ['Human rights', 'Responsible business', 'Community', 'Due diligence', 'Shared learning', 'Corporate accountability'];
function Index() {
 const content = Route.useLoaderData();
 const { settings } = content;
 return <main><section className="hero" id="home"><div className="hero-pane one" /><div className="hero-pane two" /><div className="shell hero-content"><p className="eyebrow"><span className="status-dot" />Business and human rights</p><h1 className="hero-title">BHR<span className="hero-subtitle">Young Professionals Network</span></h1><p className="hero-description">{settings.tagline}</p><div className="mt-8 flex flex-wrap gap-3"><Button asChild className="pill"><Link to="/" hash="contact">JOIN US <ArrowUpRight /></Link></Button><Button asChild variant="outline" className="pill pill-outline"><Link to="/" hash="programming">Explore what we do</Link></Button></div><div className="values-grid">{[['Connect','Find your community'],['Learn','Exchange perspectives'],['Share','Build collective knowledge'],['Grow','Move forward together']].map(([title,caption])=><div key={title}><div className="value-title">{title}</div><p className="value-caption">{caption}</p></div>)}</div></div></section><div className="topic-band" aria-hidden="true"><div className="topic-track">{[...topics,...topics].map((topic,i)=><span className="topic-item" key={i}>{topic}<span className="text-primary">/</span></span>)}</div></div><section className="shell section" id="programming"><div className="section-heading"><h2 className="section-title">What we<br /><span className="text-primary">do</span></h2><p className="section-intro">{settings.whatWeDoIntro}</p></div><div className="activity-grid">{[['Speaker Series','Conversations and learning opportunities that bring business and human rights into focus — and bring different perspectives together.'],['Community & social','Social events to meet other professionals and exchange experiences.'],['Resources','Ideas, knowledge and perspectives to support your journey in business and human rights.']].map(([title,copy])=><article className="activity-card" key={title}><div className="activity-mark" /><h3>{title}</h3><p>{copy}</p></article>)}</div></section><section id="about" className="shell about-layout"><div><img src={community} className="community-photo" alt="Illustrative photograph of young professionals exchanging ideas around a table" width={1024} height={768} loading="lazy" /></div><div className="about-copy"><p className="eyebrow">About us</p><h2 className="section-title mt-4">About us</h2>{settings.about.map((para, i) => <p key={i}>{para}</p>)}<Button asChild variant="link" className="mt-5 p-0"><Link to="/" hash="contact">Sign up <ArrowUpRight /></Link></Button></div></section><section id="leadership" className="board-section"><div className="shell section"><div className="section-heading"><div><p className="eyebrow mb-4">Get to know us</p><h2 className="section-title">Leadership <span className="text-primary">Board</span></h2></div><p className="section-intro">{settings.boardIntro}{!content.fromCms && <><br />Board profiles will be added soon.</>}</p></div><BoardGrid board={content.board} /></div></section><EventsSection content={content} /><ContactSection content={content} /><JoinBand /></main>;
}

function BoardGrid({ board }: { board: BoardMember[] }) {
  return <div className="board-grid">{board.map((m, i) => <article className="board-card" key={i}>
    {m.photo
      ? <img src={m.photo} alt={m.name} className="portrait-placeholder w-full object-cover" loading="lazy" referrerPolicy="no-referrer" />
      : <div className="portrait-placeholder" aria-label="Board portrait to be provided"><span>{String(i + 1).padStart(2, '0')}</span></div>}
    {m.name ? <>
      <h3>{m.name}</h3>
      <p>{[m.role, m.organisation].filter(Boolean).join(' · ')}</p>
      {m.bio && <p>{m.bio}</p>}
    </> : <>
      <h3>Board member</h3><p>Job title · Organisation</p><p>Headshot, name and biography to follow.</p><span className="draft-label mt-4">Profile coming soon</span>
    </>}
  </article>)}</div>;
}

function EventsSection({ content }: { content: SiteContent }) {
  const [tab, setTab] = useState<EventItem['status']>('Upcoming');
  const [filter, setFilter] = useState('All events');
  const categories = ['All events', ...Array.from(new Set(content.events.map((e) => e.type).filter(Boolean)))];
  const shown = content.events.filter((e) => e.status === tab && (filter === 'All events' || filter === e.type));
  return <section id="events" className="shell section">
    <div className="section-heading"><h2 className="section-title">Events</h2><p className="section-intro">{content.settings.eventsIntro}</p></div>
    <div className="event-tabs" role="tablist" aria-label="Event archive">
      <Button role="tab" aria-selected={tab === 'Upcoming'} variant={tab === 'Upcoming' ? 'default' : 'ghost'} onClick={() => setTab('Upcoming')}>Upcoming events</Button>
      <Button role="tab" aria-selected={tab === 'Past'} variant={tab === 'Past' ? 'default' : 'ghost'} onClick={() => setTab('Past')}>Past events</Button>
    </div>
    <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
      <p className="text-sm text-muted-foreground">{content.fromCms ? '' : 'Illustrative entries · event details to be confirmed'}</p>
      <label className="text-sm text-muted-foreground">Category <select aria-label="Event category" value={filter} onChange={(e) => setFilter(e.target.value)} className="ml-3 rounded-md border border-border bg-secondary p-2 text-foreground">{categories.map((c) => <option key={c}>{c}</option>)}</select></label>
    </div>
    <div className="activity-grid">{shown.map((e, i) => <article key={`${e.title}-${i}`} className="event-card">
      <p className="eyebrow">{e.type}</p>
      <h3>{e.title}</h3>
      <p>{e.description}</p>
      <div className="mt-7 flex items-center justify-between gap-3">
        {content.fromCms
          ? (e.link ? <a className="contact-link" href={e.link} target="_blank" rel="noreferrer">Details <ArrowUpRight size={16} /></a> : <span />)
          : <span className="draft-label">Sample event</span>}
        <span className="text-xs text-muted-foreground">{content.fromCms ? [e.date, e.location].filter(Boolean).join(' · ') : (tab === 'Past' ? 'Archive preview' : 'Date & location to follow')}</span>
      </div>
    </article>)}</div>
    {shown.length === 0 && <p className="py-16 text-muted-foreground">{tab === 'Upcoming' ? 'No upcoming events yet. Check back soon.' : 'No past events yet.'}</p>}
  </section>;
}

function ContactSection({ content }: { content: SiteContent }) {
  const { email, linkedin } = content.settings;
  return <section id="contact" className="shell section">
    <div className="section-heading"><h2 className="section-title">Contact / <span className="text-primary">Join Us</span></h2><p className="section-intro">Questions about joining, events or collaborations? Get in touch.</p></div>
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
      <img src={community} width={1024} height={768} alt="Illustrative photograph of professionals connecting and sharing ideas" className="contact-image" loading="lazy" />
    </div>
  </section>;
}
