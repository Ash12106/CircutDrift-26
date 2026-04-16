import React, { useEffect, useState } from 'react';
import { NAV_LINKS } from '../data/constants';
// GooeyNav removed: using a single menu toggle for all platforms

export default function Navbar() {
  const [active, setActive] = useState('About');
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // No platform detection — menu toggle is used for all users

  const handleClick = (link) => {
    // map nav labels to section IDs; Contact should land on the student coordinators section
    const key = link.toLowerCase();
    const id = key === 'contact' || key === 'contact us' ? 'coordinators' : key;
    const el = document.getElementById(id);
    if (el) {
      // account for fixed header height so the section is not hidden behind it
      const header = document.querySelector('.cyber-header');
      const headerHeight = header ? header.getBoundingClientRect().height : 80;
      const top = el.getBoundingClientRect().top + window.scrollY - headerHeight - 12;
      window.scrollTo({ top, behavior: 'smooth' });
    }
    setActive(link);
    setOpen(false);
  };

  return (
    <header className={`cyber-header ${scrolled ? 'scrolled' : ''} ${open ? 'open' : ''}`}>
      {/* logo and brand removed - menu-only header requested */}

      <div style={{ position: 'relative', pointerEvents: 'auto', display: 'flex', alignItems: 'center', gap: 20 }}>
        {/* Single menu toggle for all platforms - positioned via CSS */}
        <button className="menu-icon" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          <span></span><span></span><span></span>
        </button>
      </div>

      <div className="date-block">
        <div className="date-text">In May<br />2026</div>
        <div className="date-line"></div>
      </div>

      {/* Mobile side menu (slides in) */}
      <nav className={`mobile-side ${open ? 'open' : ''}`} aria-hidden={!open}>
        <button className="mobile-close" onClick={() => setOpen(false)} aria-label="Close menu">✕</button>
        <ul>
          {NAV_LINKS.map((l) => (
            <li key={l} onClick={() => { handleClick(l); setOpen(false); }}>{l}</li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
