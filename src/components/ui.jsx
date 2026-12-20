import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

export const EASE = [0.22, 1, 0.36, 1];
export const SPRING = { type: 'spring', stiffness: 520, damping: 40 };

export const MotionLink = motion.create(Link);

export function useTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} — Rishaan Kala` : 'Rishaan Kala';
  }, [title]);
}

export function Arrow({ className = 'arrow', size = 16 }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
    </svg>
  );
}

/** "View all →" style link with hover/tap feedback */
export function ArrowLink({ to, children, className = 'link-arrow' }) {
  return (
    <MotionLink to={to} className={className} whileTap={{ scale: 0.96 }} transition={{ duration: 0.12 }}>
      {children}
      <Arrow />
    </MotionLink>
  );
}

/** Fade + slide in when scrolled into view */
export function Reveal({ children, delay = 0, y = 14, as = 'div', className, ...rest }) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -6% 0px' }}
      transition={{ duration: 0.55, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </Comp>
  );
}

/** Wipe-down clip reveal with a gentle settle-in scale */
export function ImageReveal({ children, className = '', delay = 0, style }) {
  return (
    <motion.div
      className={`imgr ${className}`}
      style={style}
      initial={{ clipPath: 'inset(0 0 100% 0)' }}
      whileInView={{ clipPath: 'inset(0 0 0% 0)' }}
      viewport={{ once: true, margin: '0px 0px -4% 0px' }}
      transition={{ duration: 0.75, delay, ease: EASE }}
    >
      <motion.div
        className="imgr-in"
        initial={{ scale: 1.12 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, delay, ease: EASE }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

const hash = (s) => {
  let h = 2166136261;
  for (const c of s) {
    h ^= c.charCodeAt(0);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

/** Topographic placeholder for items without a photo yet */
export function Placeholder({ seed, label }) {
  const paths = useMemo(() => {
    const h = hash(seed);
    const r = (n) => ((h >> (n * 3)) & 255) / 255;
    const cx = 150 + r(1) * 100;
    const cy = 70 + r(2) * 60;
    const p1 = r(3) * 6.28;
    const p2 = r(4) * 6.28;
    const out = [];
    for (let i = 0; i < 10; i++) {
      const base = 12 + i * 14;
      let d = '';
      for (let k = 0; k <= 72; k++) {
        const t = (k / 72) * Math.PI * 2;
        const rad = base * (1 + 0.14 * Math.sin(3 * t + p1 + i * 0.15) + 0.08 * Math.sin(5 * t + p2));
        d += `${k ? 'L' : 'M'}${(cx + Math.cos(t) * rad * 1.8).toFixed(1)} ${(cy + Math.sin(t) * rad).toFixed(1)}`;
      }
      out.push(d + 'Z');
    }
    return out;
  }, [seed]);
  return (
    <svg className="ph" viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label}>
      <rect width="400" height="200" fill="#151514" />
      {paths.map((d, i) => (
        <path key={i} d={d} fill="none" stroke="#55534b" strokeWidth="0.9" opacity={1 - i * 0.06} />
      ))}
      <text x="14" y="187" fill="#8d8a80" fontSize="10" fontFamily="IBM Plex Mono, monospace" letterSpacing="1.2">
        {label.toUpperCase()}
      </text>
    </svg>
  );
}

/** Photo if there is one, topographic placeholder if not */
export function Media({ item, className = '', delay = 0, lazy = true }) {
  return (
    <ImageReveal className={className} delay={delay}>
      {item.img ? (
        <img src={item.img} alt={item.title} loading={lazy ? 'lazy' : 'eager'} decoding="async" />
      ) : (
        <Placeholder seed={item.slug} label={item.cat} />
      )}
    </ImageReveal>
  );
}

/** Tabs with a shared animated underline */
export function FilterTabs({ id, items, value, onChange }) {
  return (
    <div className="tabs" role="tablist">
      {items.map((it) => (
        <motion.button
          key={it.key}
          role="tab"
          aria-selected={value === it.key}
          className={`tab${value === it.key ? ' on' : ''}`}
          onClick={() => onChange(it.key)}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.1 }}
        >
          {it.label}
          {it.count != null && ` (${it.count})`}
          {value === it.key && <motion.span layoutId={`${id}-ul`} className="tab-ul" transition={SPRING} />}
        </motion.button>
      ))}
    </div>
  );
}

const SORT_LABELS = { newest: 'Newest', oldest: 'Oldest', az: 'A – Z', score: 'Highest score' };

export function Sort({ value, onChange, options = ['newest', 'oldest', 'az'] }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const away = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('pointerdown', away);
      document.removeEventListener('keydown', esc);
    };
  }, [open]);

  return (
    <div className="sort" ref={ref}>
      <motion.button
        className="sort-btn"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        whileTap={{ scale: 0.96 }}
        transition={{ duration: 0.1 }}
      >
        Sort: {SORT_LABELS[value]}
        <svg width="10" height="6" viewBox="0 0 10 6" aria-hidden="true">
          <path d="M0 0h10L5 6z" fill="currentColor" />
        </svg>
      </motion.button>
      <AnimatePresence>
        {open && (
          <motion.div
            className="sort-menu"
            role="listbox"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: EASE }}
          >
            {options.map((o) => (
              <button
                key={o}
                role="option"
                aria-selected={o === value}
                onClick={() => {
                  onChange(o);
                  setOpen(false);
                }}
              >
                {SORT_LABELS[o]}
                {o === value && <span>✓</span>}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
