import { useCallback, useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EASE } from './ui.jsx';

const WORD = 'KALA'.split('');

/**
 * Black screen, one word. Plays once per visit (App remembers via sessionStorage).
 *  - letters rise in one by one (~1.3s), hold, then the word fades
 *  - the site mounts underneath while the black veil lifts
 * Click / Enter / Esc skips it.
 */
export default function Intro({ onReveal, onDone }) {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState('in'); // 'in' -> 'out'

  const leave = useCallback(() => setPhase((p) => (p === 'in' ? 'out' : p)), []);

  // hold on screen ~2.7s, then leave
  useEffect(() => {
    const t = setTimeout(leave, reduce ? 1500 : 2700);
    const key = (e) => (e.key === 'Escape' || e.key === 'Enter') && leave();
    window.addEventListener('keydown', key);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', key);
    };
  }, [leave, reduce]);

  // lock scroll while black, release as soon as we start leaving
  useEffect(() => {
    if (phase === 'in') document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [phase]);

  useEffect(() => {
    if (phase !== 'out') return;
    onReveal();
    const t = setTimeout(onDone, 1700);
    return () => clearTimeout(t);
  }, [phase, onReveal, onDone]);

  const out = phase === 'out';

  return (
    <motion.div
      className="intro"
      role="presentation"
      onClick={leave}
      initial={{ opacity: 1 }}
      animate={{ opacity: out ? 0 : 1 }}
      transition={{ duration: 1.1, delay: out ? 0.45 : 0, ease: [0.45, 0, 0.25, 1] }}
      style={{ pointerEvents: out ? 'none' : 'auto' }}
    >
      <motion.h1
        className="intro-word"
        aria-label="Kala"
        animate={{ opacity: out ? 0 : 1 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
      >
        {WORD.map((c, i) => (
          <motion.span
            key={i}
            aria-hidden="true"
            initial={{ opacity: 0, y: reduce ? 0 : 16, filter: reduce ? 'blur(0px)' : 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1, delay: 0.4 + i * 0.2, ease: EASE }}
          >
            {c}
          </motion.span>
        ))}
      </motion.h1>
    </motion.div>
  );
}
