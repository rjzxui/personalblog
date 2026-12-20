import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLink, EASE, Arrow, Media, Reveal, useTitle } from '../components/ui.jsx';
import { fmtDate, fmtScore, SECTIONS, sortItems } from '../data.js';
import NotFound from './NotFound.jsx';

export default function Entry() {
  const { section, slug } = useParams();
  const sec = SECTIONS[section];
  const list = sec ? sortItems(sec.list, 'newest') : [];
  const idx = list.findIndex((e) => e.slug === slug);
  const item = list[idx];
  useTitle(item?.title);

  if (!item) return <NotFound />;

  const newer = list[idx - 1];
  const older = list[idx + 1];
  const review = item.review && SECTIONS.reviews.list.find((r) => r.slug === item.review);
  const isPerfume = section === 'perfumes';

  return (
    <div className="wrap">
      <article className="entry">
        <Link to={sec.path} className="back">
          <Arrow /> Back to {sec.label}
        </Link>

        <div className="entry-meta">
          <span>{fmtDate(item.date)}</span>
          <span>{item.cat}</span>
          {item.score != null && <span>{fmtScore(item.score)} / 10</span>}
        </div>

        <motion.h1 initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.05, ease: EASE }}>
          {item.title}
        </motion.h1>

        {item.desc && !isPerfume && <p className="entry-lede">{item.desc}</p>}

        {(item.img || section === 'gear') && (
          <div className={`entry-media${item.portrait ? ' portrait' : ''}`}>
            <Media item={item} lazy={false} />
          </div>
        )}

        {isPerfume && <p className="hand">{item.desc}</p>}

        {item.body ? (
          <div className="entry-body">
            {item.body.map((p, i) => (
              <Reveal as="p" key={i} delay={i * 0.05}>{p}</Reveal>
            ))}
          </div>
        ) : (
          <div className="entry-body">
            <p>A fuller write-up is on its way. For now, the short version is above.</p>
          </div>
        )}

        {(item.verdict || item.score != null) && !isPerfume && (
          <Reveal className="verdict">
            <span>
              <b>Verdict.</b> {item.verdict}
            </span>
            {item.score != null && (
              <span className="big">
                {fmtScore(item.score)} <small>/ 10</small>
              </span>
            )}
          </Reveal>
        )}

        {review && (
          <div className="related">
            <ArrowLink to={`/reviews/${review.slug}`}>Read the full review</ArrowLink>
          </div>
        )}

        <nav className="pager" aria-label="More entries">
          {newer ? (
            <Link to={`${sec.path}/${newer.slug}`} className="prev">
              <small>← Newer</small>
              <b>{newer.title}</b>
            </Link>
          ) : (
            <span />
          )}
          {older ? (
            <Link to={`${sec.path}/${older.slug}`} className="next">
              <small>Older →</small>
              <b>{older.title}</b>
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </article>
    </div>
  );
}
