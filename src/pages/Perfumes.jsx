import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLink, EASE, FilterTabs, Media, MotionLink, Reveal, useTitle } from '../components/ui.jsx';
import { fmtDate, fmtScore, perfumeNotes, perfumes, scoreBucket, sortItems } from '../data.js';

const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

const RATINGS = [
  { key: 'All', label: 'All' },
  { key: '10', label: '10/10' },
  { key: '9', label: '9/10' },
  { key: '8', label: '8/10' },
  { key: '7', label: '7/10' },
  { key: 'le6', label: '≤6/10' },
];

export default function Perfumes() {
  useTitle('Perfumes');
  const [rating, setRating] = useState('All');
  const journal = useMemo(
    () => sortItems(rating === 'All' ? perfumes : perfumes.filter((p) => scoreBucket(p.score) === rating), 'newest'),
    [rating]
  );

  return (
    <div className="wrap">
      <div className="page-head head-row">
        <div>
          <motion.h1 className="h1" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.05, ease: EASE }}>
            Perfumes
          </motion.h1>
          <motion.p className="lede" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15, ease: EASE }}>
            My fragrance collection, reviews and notes.
          </motion.p>
        </div>
        <motion.nav className="bracket-nav" aria-label="On this page" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
          {[
            ['collection', 'Collection'],
            ['journal', 'Reviews'],
            ['notes', 'Notes'],
          ].map(([id, label]) => (
            <motion.button key={id} className="bracket-btn" onClick={() => scrollTo(id)} whileTap={{ scale: 0.94 }} transition={{ duration: 0.1 }}>
              <i>[</i> {label} <i>]</i>
            </motion.button>
          ))}
        </motion.nav>
      </div>

      <section className="sec scroll-target" id="collection">
        <Reveal className="sec-head">
          <h2>My Collection</h2>
          <ArrowLink to={`/perfumes/${perfumes[0].slug}`}>View All</ArrowLink>
        </Reveal>
        <div className="perf-grid">
          {perfumes.map((p, i) => (
            <MotionLink key={p.slug} to={`/perfumes/${p.slug}`} className="perf-card has-hover" whileTap={{ scale: 0.97 }} transition={{ duration: 0.12 }}>
              <Media item={p} delay={i * 0.07} />
              <div className="perf-name">
                <span>{p.short[0]}</span>
                <span>{p.short[1]}</span>
              </div>
            </MotionLink>
          ))}
        </div>
      </section>

      <section className="sec scroll-target" id="journal">
        <Reveal className="sec-head">
          <h2>Reviews / Journal</h2>
          <FilterTabs id="rating" items={RATINGS} value={rating} onChange={setRating} />
        </Reveal>
        <ul>
          <AnimatePresence mode="popLayout" initial={false}>
            {journal.map((p) => (
              <motion.li
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3, ease: EASE }}
              >
                <MotionLink to={`/perfumes/${p.slug}`} className="jrow has-hover" whileTap={{ scale: 0.992 }}>
                  <Media item={p} className="light" />
                  <div>
                    <h3 className="jrow-title"><span>{p.title}</span></h3>
                    <p className="jrow-date">{fmtDate(p.date)}</p>
                  </div>
                  <p className="jrow-quote">{p.desc}</p>
                  <span className="jrow-score">{fmtScore(p.score)} / 10</span>
                </MotionLink>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        {journal.length === 0 && <p className="empty">Nothing in this bucket yet.</p>}
      </section>

      <section className="sec scroll-target" id="notes">
        <Reveal className="sec-head">
          <h2>Notes</h2>
        </Reveal>
        <div className="notes-grid">
          {perfumeNotes.map((n, i) => (
            <Reveal key={n.title} className="note" delay={i * 0.08}>
              <h3>{n.title}</h3>
              <p>{n.text}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
