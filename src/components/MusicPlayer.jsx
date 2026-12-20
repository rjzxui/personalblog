import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const SRC = '/audio/ivy.mp3';
const TITLE = 'Ivy';
const ARTIST = 'Frank Ocean';
const PREF_KEY = 'kala-music'; // 'on' | 'off' — remembered across visits
const TIME_KEY = 'kala-music-t'; // playback position, remembered across reloads
const VOLUME = 0.55;

const read = (store, key) => {
  try {
    return store.getItem(key);
  } catch {
    return null;
  }
};
const write = (store, key, val) => {
  try {
    store.setItem(key, val);
  } catch {
    /* private mode etc. — preference just won't persist */
  }
};

/**
 * One <audio> element, mounted once above the router, so navigating never
 * restarts it. Autoplay with sound is usually blocked by browsers; when that
 * happens the pill says "Tap anywhere to play" and the first interaction
 * starts the music. The play/pause choice is stored and respected.
 */
export default function MusicPlayer() {
  const audio = useRef(null);
  const root = useRef(null);
  const fade = useRef(0);
  const wantRef = useRef(read(localStorage, PREF_KEY) !== 'off');
  const [want, setWant] = useState(wantRef.current);
  const [playing, setPlaying] = useState(false);
  const [blocked, setBlocked] = useState(false);

  const fadeTo = useCallback((target, ms = 900, done) => {
    const a = audio.current;
    if (!a) return;
    cancelAnimationFrame(fade.current);
    const from = a.volume;
    const t0 = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - t0) / ms);
      a.volume = Math.max(0, Math.min(1, from + (target - from) * k));
      if (k < 1) fade.current = requestAnimationFrame(step);
      else done?.();
    };
    fade.current = requestAnimationFrame(step);
  }, []);

  const start = useCallback(() => {
    const a = audio.current;
    if (!a) return Promise.resolve(false);
    a.volume = 0;
    return a
      .play()
      .then(() => {
        setBlocked(false);
        fadeTo(VOLUME, 1400);
        return true;
      })
      .catch(() => {
        setBlocked(true); // autoplay with sound refused
        return false;
      });
  }, [fadeTo]);

  // mount: restore position, try to autoplay, and arm a first-interaction fallback
  useEffect(() => {
    const a = audio.current;
    if (!a) return;

    const saved = parseFloat(read(sessionStorage, TIME_KEY));
    const restore = () => {
      if (saved > 0 && saved < (a.duration || Infinity)) a.currentTime = saved;
    };
    a.addEventListener('loadedmetadata', restore, { once: true });

    if (wantRef.current) start();

    const kick = (e) => {
      if (root.current?.contains(e.target)) return; // the pill handles its own clicks
      if (!wantRef.current || !a.paused) return;
      start().then((ok) => ok && disarm());
    };
    const events = ['pointerdown', 'keydown', 'touchstart'];
    const disarm = () => events.forEach((n) => window.removeEventListener(n, kick, true));
    events.forEach((n) => window.addEventListener(n, kick, true));

    const save = () => write(sessionStorage, TIME_KEY, String(a.currentTime));
    window.addEventListener('pagehide', save);
    document.addEventListener('visibilitychange', save);

    return () => {
      disarm();
      cancelAnimationFrame(fade.current);
      window.removeEventListener('pagehide', save);
      document.removeEventListener('visibilitychange', save);
    };
  }, [start]);

  const toggle = () => {
    const a = audio.current;
    if (!a) return;
    if (a.paused) {
      wantRef.current = true;
      setWant(true);
      write(localStorage, PREF_KEY, 'on');
      start();
    } else {
      wantRef.current = false;
      setWant(false);
      write(localStorage, PREF_KEY, 'off');
      fadeTo(0, 450, () => a.pause());
    }
  };

  const hint = want && blocked && !playing;

  return (
    <div className="music-wrap" ref={root}>
      <audio
        ref={audio}
        src={SRC}
        loop
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <motion.button
        className={`music${playing ? ' is-playing' : ''}${hint ? ' is-hint' : ''}`}
        onClick={toggle}
        aria-pressed={playing}
        aria-label={playing ? `Pause music: ${TITLE} by ${ARTIST}` : `Play music: ${TITLE} by ${ARTIST}`}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        whileTap={{ scale: 0.96 }}
      >
        <svg className="music-icon" width="10" height="12" viewBox="0 0 10 12" aria-hidden="true">
          {playing ? (
            <path d="M1 0h2.6v12H1zM6.4 0H9v12H6.4z" fill="currentColor" />
          ) : (
            <path d="M1 0.5 9.5 6 1 11.5z" fill="currentColor" />
          )}
        </svg>
        <span className="music-bars" aria-hidden="true">
          <i /> <i /> <i /> <i />
        </span>
        {hint ? (
          <span className="music-text">Tap anywhere to play</span>
        ) : (
          <span className="music-text music-title">
            {TITLE} <em>— {ARTIST}</em>
          </span>
        )}
      </motion.button>
    </div>
  );
}
