import { ArrowUpRight, Menu, X } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Link } from '@tanstack/react-router';
import { useState } from 'react';

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><div className="shell header-inner"><Link to="/" className="wordmark" aria-label="BHRYPN home"><img src="/bhr-logo.png" className="site-logo" width={190} height={64} alt="BHR Young Professionals Network" /></Link><nav className="desktop-nav" aria-label="Main navigation"><Link to="/" activeOptions={{ includeHash: true }} hash="home">Home</Link><Link to="/" activeOptions={{ includeHash: true }} hash="about">About Us</Link><Link to="/" activeOptions={{ includeHash: true }} hash="events">Events</Link><Link to="/" activeOptions={{ includeHash: true }} hash="leadership">Leadership Board</Link><Link to="/" activeOptions={{ includeHash: true }} hash="join">Contact</Link></nav><div className="header-actions"><Button asChild className="header-signup"><Link to="/" activeOptions={{ includeHash: true }} hash="join">Sign up</Link></Button><Button variant="ghost" size="icon" className="md:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button></div></div>{open && <nav id="mobile-nav" className="mobile-nav shell" aria-label="Mobile navigation" onClick={() => setOpen(false)}><Link to="/" activeOptions={{ includeHash: true }} hash="home">Home</Link><Link to="/" activeOptions={{ includeHash: true }} hash="about">About Us</Link><Link to="/" activeOptions={{ includeHash: true }} hash="events">Events</Link><Link to="/" activeOptions={{ includeHash: true }} hash="leadership">Leadership Board</Link><Link to="/" activeOptions={{ includeHash: true }} hash="join">Contact / Join Us</Link></nav>}</header>;
}
export function SiteFooter() { return <footer className="site-footer"><div className="shell footer-inner"><Link to="/" className="wordmark"><span className="footer-logo-title">BHR<small>Young Professionals Network</small></span></Link><p>Business and Human Rights<br />Young Professionals Network</p><div className="footer-links"><Link to="/" activeOptions={{ includeHash: true }} hash="events">Events</Link><Link to="/" activeOptions={{ includeHash: true }} hash="join">Contact / Join Us <ArrowUpRight size={14} /></Link></div><span className="footer-copy">© 2026 BHRYPN</span></div></footer>; }
const SITE_URL = 'https://bhrypn.vercel.app';
export function pageHead(title: string, description: string) {
  const fullTitle = `${title} — BHRYPN`;
  const image = `${SITE_URL}/bhr-logo.png`;
  return {
    meta: [
      { title: fullTitle },
      { name: 'description', content: description },
      { property: 'og:title', content: fullTitle },
      { property: 'og:description', content: description },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: `${SITE_URL}/` },
      { property: 'og:image', content: image },
      { property: 'og:site_name', content: 'BHRYPN' },
      { name: 'twitter:card', content: 'summary' },
    ],
    links: [{ rel: 'canonical', href: `${SITE_URL}/` }],
    scripts: [{
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'Business and Human Rights Young Professionals Network',
        alternateName: 'BHRYPN',
        url: `${SITE_URL}/`,
        logo: image,
        email: 'BHRYPN@gmail.com',
        sameAs: ['https://www.linkedin.com/groups/13029451'],
      }),
    }],
  };
}
