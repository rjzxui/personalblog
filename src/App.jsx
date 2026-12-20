import { useCallback, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Footer, Header } from './components/Layout.jsx';
import { EASE } from './components/ui.jsx';
import Intro from './components/Intro.jsx';
import MusicPlayer from './components/MusicPlayer.jsx';
import Home from './pages/Home.jsx';
import Gear from './pages/Gear.jsx';
import Perfumes from './pages/Perfumes.jsx';
import Blogs from './pages/Blogs.jsx';
import Reviews from './pages/Reviews.jsx';
import Entry from './pages/Entry.jsx';
import NotFound from './pages/NotFound.jsx';

const INTRO_KEY = 'kala-intro';
const seenIntro = () => {
  try {
    return sessionStorage.getItem(INTRO_KEY) === '1';
  } catch {
    return false;
  }
};

export default function App() {
  const location = useLocation();
  // Intro plays once per visit (tab session), never on in-site navigation.
  const [intro, setIntro] = useState(() => !seenIntro());
  const [ready, setReady] = useState(() => seenIntro());
  const reveal = useCallback(() => setReady(true), []);
  const done = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_KEY, '1');
    } catch {
      /* ignore */
    }
    setIntro(false);
  }, []);

  return (
    <>
      {intro && <Intro onReveal={reveal} onDone={done} />}
      <MusicPlayer />
      {ready && (
    <div className="app">
      <Header />
      {/* Route changes: old page fades up and out, new page slides in. */}
      <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo({ top: 0, behavior: 'instant' })}>
        <motion.main
          key={location.pathname}
          className="main"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.26, ease: EASE }}
        >
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/gear" element={<Gear />} />
            <Route path="/perfumes" element={<Perfumes />} />
            <Route path="/blogs" element={<Blogs />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/:section/:slug" element={<Entry />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </motion.main>
      </AnimatePresence>
      <Footer />
    </div>
      )}
    </>
  );
}
