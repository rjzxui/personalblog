import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Arrow, EASE, MotionLink, useTitle } from '../components/ui.jsx';
import { blogs, fmtDate, monthLabel, sortItems } from '../data.js';

const TAGS = ['All', ...Array.from(new Set(blogs.map((b) => b.cat)))];

export default function Blogs() {
  useTitle('Blogs');
  const [tag, setTag] = useState('All');
  const [q, setQ] = useState('');

  const groups = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const list = sortItems(blogs, 'newest').filter(
      (b) => (tag === 'All' || b.cat === tag) && (!needle || `${b.title} ${b.desc}`.toLowerCase().includes(needle))
    );
    const map = new Map();
    list.forEach((b) => {
      const k = monthLabel(b.date);
      map.set(k, [...(map.get(k) || []), b]);
    });
    return [...map.entries()];
  }, [tag, q]);

  return (
    <div className="wrap">
      <div className="page-head">
        <motion.h1 className="h1" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.05, ease: EASE }}>
          Blogs
        </motion.h1>
        <motion.p className="lede" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15, ease: EASE }}>
          Longer thoughts on school, code, flying, setups and whatever else I can’t fit in a sentence.
        </motion.p>
      </div>

      <div className="blog-layout">
        <aside className="blog-aside" aria-label="Filter posts">
          <p className="aside-label">Topics</p>
          <div className="tags-v">
            {TAGS.map((t) => {
              const count = t === 'All' ? blogs.length : blogs.filter((b) => b.cat === t).length;
              return (
                <motion.button key={t} className={`tag-v${tag === t ? ' on' : ''}`} onClick={() => setTag(t)} whileTap={{ scale: 0.96 }} transition={{ duration: 0.1 }}>
                  {tag === t && (
                    <motion.span layoutId="blog-marker" className="marker" transition={{ type: 'spring', stiffness: 500, damping: 36 }}>
                      →
                    </motion.span>
                  )}
                  {t} ({count})
                </motion.button>
              );
            })}
          </div>
          <label className="search">
            <span style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>Search posts</span>
            <input type="search" placeholder="Search posts…" value={q} onChange={(e) => setQ(e.target.value)} />
          </label>
        </aside>

        <div className="blog-list">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${tag}|${q}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: EASE }}
            >
              {groups.length === 0 && <p className="empty">No posts match that. Try a different word or topic.</p>}
              {groups.map(([month, posts]) => (
                <section key={month}>
                  <h2 className="month">{month}</h2>
                  {posts.map((b) => (
                    <MotionLink key={b.slug} to={`/blogs/${b.slug}`} className="row" whileTap={{ scale: 0.992 }} transition={{ duration: 0.12 }}>
                      <span className="row-date">{fmtDate(b.date).replace(/, \d{4}$/, '')}</span>
                      <div className="row-main">
                        <h3 className="row-title"><span>{b.title}</span></h3>
                        <p className="row-desc">{b.desc}</p>
                      </div>
                      <span className="row-tag">{b.cat}</span>
                      <Arrow className="row-arrow" />
                    </MotionLink>
                  ))}
                </section>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
