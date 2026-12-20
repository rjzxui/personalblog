import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Arrow, EASE, FilterTabs, MotionLink, Reveal, Sort, useTitle } from '../components/ui.jsx';
import { fmtDate, fmtScore, REVIEW_CATS, reviews, sortItems } from '../data.js';

export default function Reviews() {
  useTitle('Reviews');
  const [cat, setCat] = useState('All');
  const [sort, setSort] = useState('newest');

  const tabs = useMemo(
    () => [
      { key: 'All', label: 'All', count: reviews.length },
      ...REVIEW_CATS.map((c) => ({ key: c, label: c, count: reviews.filter((r) => r.cat === c).length })),
    ],
    []
  );
  const items = useMemo(() => sortItems(cat === 'All' ? reviews : reviews.filter((r) => r.cat === cat), sort), [cat, sort]);

  return (
    <div className="wrap">
      <div className="page-head">
        <motion.h1 className="h1" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.05, ease: EASE }}>
          Reviews
        </motion.h1>
        <motion.p className="lede" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15, ease: EASE }}>
          Honest, long-term thoughts on things I actually use. Scores are out of 10 and entirely personal.
        </motion.p>
      </div>

      <Reveal className="toolbar">
        <FilterTabs id="reviews" items={tabs} value={cat} onChange={setCat} />
        <Sort value={sort} onChange={setSort} options={['newest', 'oldest', 'score', 'az']} />
      </Reveal>

      <ul>
        <AnimatePresence mode="popLayout" initial={false}>
          {items.map((r, i) => (
            <motion.li
              key={r.slug}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3, ease: EASE }}
            >
              <MotionLink to={`/reviews/${r.slug}`} className="rrow" whileTap={{ scale: 0.992 }}>
                <span className="rrow-idx">{String(i + 1).padStart(2, '0')}</span>
                <span className="row-date">{fmtDate(r.date)}</span>
                <div className="row-main">
                  <h2 className="row-title"><span>{r.title}</span></h2>
                  <p className="row-desc">{r.desc}</p>
                </div>
                <span className="row-tag">{r.cat}</span>
                <span className="score">
                  {r.score == null ? (
                    <small>unscored</small>
                  ) : (
                    <>
                      {fmtScore(r.score)}
                      <small> /10</small>
                      <span className="score-bar">
                        <motion.i
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: r.score / 10 }}
                          transition={{ duration: 0.8, delay: 0.15 + i * 0.05, ease: EASE }}
                          style={{ width: '100%' }}
                        />
                      </span>
                    </>
                  )}
                </span>
                <Arrow className="row-arrow" />
              </MotionLink>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}
