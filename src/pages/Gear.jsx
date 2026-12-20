import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EASE, FilterTabs, Media, MotionLink, Reveal, Sort, useTitle } from '../components/ui.jsx';
import { fmtDate, gear, GEAR_CATS, sortItems } from '../data.js';

export default function Gear() {
  useTitle('Gear');
  const [cat, setCat] = useState('All');
  const [sort, setSort] = useState('newest');

  const tabs = useMemo(
    () => [
      { key: 'All', label: 'All', count: gear.length },
      ...GEAR_CATS.map((c) => ({ key: c, label: c, count: gear.filter((g) => g.cat === c).length })),
    ],
    []
  );
  const items = useMemo(() => sortItems(cat === 'All' ? gear : gear.filter((g) => g.cat === cat), sort), [cat, sort]);

  return (
    <div className="wrap">
      <div className="page-head">
        <motion.h1 className="h1" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.05, ease: EASE }}>
          Gear
        </motion.h1>
        <motion.p className="lede" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15, ease: EASE }}>
          A log of the peripherals I use, have used, and my thoughts on them.
          <br />
          Mostly for myself, but maybe useful for someone else too.
        </motion.p>
      </div>

      <Reveal className="toolbar">
        <FilterTabs id="gear" items={tabs} value={cat} onChange={setCat} />
        <Sort value={sort} onChange={setSort} />
      </Reveal>

      <ul>
        <AnimatePresence mode="popLayout" initial={false}>
          {items.map((g, i) => (
            <motion.li
              key={g.slug}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3, ease: EASE }}
            >
              <MotionLink to={`/gear/${g.slug}`} className="grow has-hover" whileTap={{ scale: 0.992 }}>
                <Media item={g} delay={Math.min(i, 4) * 0.05} />
                <div>
                  <h2 className="grow-title"><span>{g.title}</span></h2>
                  <p className="grow-desc">{g.desc}</p>
                  <span className="grow-cat">{g.cat}</span>
                </div>
                <span className="grow-date">{fmtDate(g.date)}</span>
              </MotionLink>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}
