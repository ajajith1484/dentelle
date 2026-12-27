import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Button, img } from './ui.jsx';
import { pages, site, cases, articles } from '../data/site.js';

const light = ['/about', '/service', '/transformation', '/pricing', '/journal', '/contact', '/privacy-policy', '/terms-conditions'];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const { pathname } = useLocation();
  const path = pathname.replace(/\/+$/, '');
  const known = light.includes(path)
    || cases.some((c) => path === `/transformation/${c.slug}`) || articles.some((a) => path === `/journal/${a.slug}`);

  useEffect(() => {
    if (!open) return undefined;
    const key = (e) => e.key === 'Escape' && setOpen(false);
    const out = (e) => !ref.current?.contains(e.target) && setOpen(false);
    window.addEventListener('keydown', key);
    window.addEventListener('pointerdown', out);
    return () => {
      window.removeEventListener('keydown', key);
      window.removeEventListener('pointerdown', out);
    };
  }, [open]);

  return (
    <header className={`nav wrap ${known ? 'on-light' : 'on-blue'}`} ref={ref}>
      <div className="nav-row">
        <Link to="/" className="logo-wordmark" aria-label="Dentally Yours Dental Clinic, home">Dentally <em>Yours</em></Link>
        <div className="nav-actions">
          <button type="button" className={`menu-btn ${open ? 'open' : ''}`} aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
            <i /> Menu
          </button>
          <Button to="/contact" light={!known} dot={false} className="nav-contact">Contact</Button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="menu" className="menu" aria-label="Main" data-lenis-prevent
            initial={{ opacity: 0, clipPath: 'inset(0 0 88% 0 round 20px)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0 round 20px)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 88% 0 round 20px)' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div>
              <p>Main Pages</p>
              <ul>{pages.map(([t, to]) => <li key={to}><Link to={to} onClick={() => setOpen(false)}>{t}</Link></li>)}</ul>
            </div>
            <div>
              <p>Details Pages</p>
              <ul>
                <li><Link to={`/transformation/${cases[0].slug}`}>Transformation<br />Details</Link></li>
                <li><Link to={`/journal/${articles[0].slug}`}>Blog Details</Link></li>
              </ul>
            </div>
            <div className="menu-loc">
              <p>Location</p>
              <address>{site.address[0]}<br />{site.address[1]}</address>
              <dl>{site.hours.map(([d, h]) => <div key={d}><dt>{d}</dt><dd>{h}</dd></div>)}</dl>
            </div>
            <div className="menu-card" style={{ backgroundImage: `url(${img('menu')})` }}>
              <div>
                <h2>One Step <em>Away</em></h2>
                <p>Reserve Your Appointment Online Or Visit Us In Whitefield — Whichever Works Best For You.</p>
                <Button to="/contact">Book An Appointment</Button>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
