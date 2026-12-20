import { motion } from 'framer-motion';
import { ArrowLink, EASE, ImageReveal, Media, MotionLink, Arrow, Reveal, useTitle } from '../components/ui.jsx';
import { blogs, fmtDate, gear, perfumes, reviews, sortItems } from '../data.js';

function Row({ item, base }) {
  return (
    <MotionLink to={`${base}/${item.slug}`} className="row" whileTap={{ scale: 0.992 }} transition={{ duration: 0.12 }}>
      <span className="row-date">{fmtDate(item.date)}</span>
      <div className="row-main">
        <h3 className="row-title"><span>{item.title}</span></h3>
        <p className="row-desc">{item.desc}</p>
      </div>
      <span className="row-tag">{item.cat}</span>
      <Arrow className="row-arrow" />
    </MotionLink>
  );
}

function Section({ title, to, children }) {
  return (
    <section className="sec">
      <Reveal className="sec-head">
        <h2>{title}</h2>
        <ArrowLink to={to}>View all</ArrowLink>
      </Reveal>
      {children}
    </section>
  );
}

export default function Home() {
  useTitle('');
  const latestBlogs = sortItems(blogs, 'newest').slice(0, 3);
  const latestReviews = sortItems(reviews, 'newest').slice(0, 3);
  const latestGear = sortItems(gear, 'newest').filter((g) => g.img).slice(0, 3);
  const shelf = perfumes.slice(0, 6);

  return (
    <div className="wrap">
      <div className="page-head">
        <motion.h1
          className="h1"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
        >
          Hi, I’m Rishaan.
        </motion.h1>
        <motion.p
          className="lede"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: EASE }}
        >
          A space for my thoughts, reviews, and things I’m into — gear, fragrances, setups and more.
        </motion.p>
      </div>

      <Section title="Blog" to="/blogs">
        {latestBlogs.map((b, i) => (
          <Reveal key={b.slug} delay={i * 0.06}>
            <Row item={b} base="/blogs" />
          </Reveal>
        ))}
      </Section>

      <Section title="Reviews" to="/reviews">
        {latestReviews.map((r, i) => (
          <Reveal key={r.slug} delay={i * 0.06}>
            <Row item={r} base="/reviews" />
          </Reveal>
        ))}
      </Section>

      <Section title="Gear" to="/gear">
        <div className="strip3">
          {latestGear.map((g, i) => (
            <MotionLink key={g.slug} to={`/gear/${g.slug}`} className="strip-card has-hover" whileTap={{ scale: 0.985 }} transition={{ duration: 0.12 }}>
              <ImageReveal delay={i * 0.08}>
                <img src={g.img} alt={g.title} loading="lazy" />
              </ImageReveal>
              <div className="strip-cap">
                <b>{g.title}</b>
                <span>{fmtDate(g.date)}</span>
              </div>
            </MotionLink>
          ))}
        </div>
      </Section>

      <Section title="Perfumes" to="/perfumes">
        <div className="perf-grid">
          {shelf.map((p, i) => (
            <MotionLink key={p.slug} to={`/perfumes/${p.slug}`} className="perf-card has-hover" whileTap={{ scale: 0.97 }} transition={{ duration: 0.12 }}>
              <Media item={p} delay={i * 0.06} />
              <div className="perf-name">
                <span>{p.short[0]}</span>
                <span>{p.short[1]}</span>
              </div>
            </MotionLink>
          ))}
        </div>
      </Section>
    </div>
  );
}
