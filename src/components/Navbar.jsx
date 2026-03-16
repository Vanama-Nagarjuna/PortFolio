import React, { useState, useEffect } from 'react';
import './Navbar.css';

const LINKS = ['Home','About','Skills','Projects','Experience','Contact'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('Home');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navTo = (link) => {
    setActive(link); setMenuOpen(false);
    document.getElementById(link.toLowerCase())?.scrollIntoView({ behavior:'smooth' });
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner">
        <div className="nav-logo" onClick={() => navTo('Home')}>
          <span className="logo-lt">&lt;</span>
          <span className="logo-vn">VN</span>
          <span className="logo-lt">/&gt;</span>
        </div>
        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {LINKS.map(l => (
            <li key={l}>
              <button className={`nav-btn ${active===l?'active':''}`} onClick={() => navTo(l)}>{l}</button>
            </li>
          ))}
        </ul>
        <a href="mailto:vanamalanagarjuna2002@gmail.com" className="nav-cta">Hire Me</a>
        <button className={`hamburger ${menuOpen?'open':''}`} onClick={() => setMenuOpen(!menuOpen)}>
          <span/><span/><span/>
        </button>
      </div>
    </nav>
  );
}
