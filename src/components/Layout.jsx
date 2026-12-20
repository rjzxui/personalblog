import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { EASE, SPRING } from './ui.jsx';
import { SOCIAL } from '../data.js';

export const NAV = [
  { to: '/', label: 'Home', hint: '01' },
  { to: '/gear', label: 'Gear', hint: '02' },
  { to: '/perfumes', label: 'Perfumes', hint: '03' },
  { to: '/blogs', label: 'Blogs', hint: '04' },
  { to: '/reviews', label: 'Reviews', hint: '05' },
];

const isActive = (path, to) => (to === '/' ? path === '/' : path === to || path.startsWith(to + '/'));

export function Header() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', esc);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', esc);
    };
  }, [open]);

  return (
    <>
      <header className={`header${scrolled ? ' scrolled' : ''}${open ? ' menu-open' : ''}`}>
        <div className="wrap header-in">
          <motion.div whileTap={{ scale: 0.97 }} transition={{ duration: 0.1 }}>
            <Link to="/" className="logo" aria-label="Rishaan Kala — home">
              Rishaan Kala
            </Link>
          </motion.div>

          <nav className="nav" aria-label="Main">
            {NAV.map((n) => {
              const active = isActive(pathname, n.to);
              return (
                <motion.span key={n.to} whileTap={{ scale: 0.95 }} transition={{ duration: 0.1 }} style={{ display: 'inline-block' }}>
                  <Link to={n.to} className={active ? 'active' : ''} aria-current={active ? 'page' : undefined}>
                    {n.label}
                    {active && <motion.span layoutId="nav-underline" className="nav-ul" transition={SPRING} />}
                  </Link>
                </motion.span>
              );
            })}
          </nav>

          <motion.button
            className="menu-btn"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
            whileTap={{ scale: 0.94 }}
            transition={{ duration: 0.1 }}
          >
            <span>[</span> {open ? 'Close' : 'Menu'} <span>]</span>
          </motion.button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="sheet"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: EASE }}
          >
            <nav aria-label="Mobile">
              {NAV.map((n, i) => (
                <motion.div
                  key={n.to}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, delay: 0.05 + i * 0.05, ease: EASE }}
                >
                  <Link to={n.to} className={`sheet-link${isActive(pathname, n.to) ? ' active' : ''}`}>
                    {n.label}
                    <small>{n.hint}</small>
                  </Link>
                </motion.div>
              ))}
            </nav>
            <motion.div
              className="sheet-foot"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
            >
              <a href={`mailto:${SOCIAL.email}`}>{SOCIAL.email}</a>
              <span>© 2026 Rishaan Kala</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-in">
        <span>© 2026 Rishaan Kala</span>
        <div className="footer-links">
          <a href={SOCIAL.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={SOCIAL.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={`mailto:${SOCIAL.email}`}>Email</a>
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            whileTap={{ scale: 0.94 }}
            transition={{ duration: 0.1 }}
          >
            Back to top ↑
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
