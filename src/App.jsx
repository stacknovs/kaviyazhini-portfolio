import { lazy, Suspense, useCallback, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { SmoothScrollProvider, useScrollLock, useSmoothScroll } from './hooks/smoothScroll';
import CustomCursor from './components/CustomCursor';
import OpeningSequence from './components/OpeningSequence';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Scene from './components/Scene';
import About from './components/About';
import Originals from './components/Originals';
import TopPicks from './components/TopPicks';
import Skills from './components/Skills';
import ResumeSection from './components/ResumeViewer';
import Achievements from './components/Achievements';
import FinalCTA from './components/FinalCTA';
import { EASE } from './components/fx';

// Overlays are only needed on demand — split them out of the first load.
const ResumeModal = lazy(() => import('./components/ResumeModal'));

// Page order: About, Skills (Top Picks + Skills), Experience (story), Projects, Services (moments).
const ORDER = ['about', 'picks', 'skills', 'story', 'originals', 'moments'];

// Search-engine crawlers skip the intro so they see the real page content straight away.
function isCrawler() {
  try {
    return /bot|crawl|spider|slurp|lighthouse|pagespeed|headless/i.test(navigator.userAgent);
  } catch {
    return false;
  }
}

export default function App() {
  return (
    <SmoothScrollProvider>
      <Series />
    </SmoothScrollProvider>
  );
}

function Series() {
  const { scrollTo } = useSmoothScroll();
  const [intro, setIntro] = useState(() => !isCrawler());
  const [siteReady, setSiteReady] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  // Page scroll stays locked while the intro is on screen.
  useScrollLock(intro);

  // The site mounts a little before the intro ends, so the heavy work happens while the intro is still.
  const revealSite = useCallback(() => setSiteReady(true), []);
  const finishIntro = useCallback(() => {
    setSiteReady(true);
    setIntro(false);
    scrollTo(0, { offset: 0, immediate: true });
  }, [scrollTo]);
  const closeResume = useCallback(() => setResumeOpen(false), []);

  const sections = {
    about: <About />,
    picks: <TopPicks />,
    skills: <Skills />,
    story: <ResumeSection onView={() => setResumeOpen(true)} />,
    originals: <Originals />,
    moments: <Achievements />,
  };

  return (
    <LayoutGroup>
      <div className="grain" aria-hidden />
      <CustomCursor />

      {intro && <OpeningSequence onReveal={revealSite} onDone={finishIntro} />}

      {(siteReady || !intro) && (
        <>
          {/* Navbar must stay OUTSIDE the animated wrapper below. Its blur filter would break position: fixed. */}
          <Navbar />

          <motion.div
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: EASE }}
          >
            <main>
              <Hero onResume={() => setResumeOpen(true)} />
              {ORDER.map((id) => (
                <Scene key={id} id={id} className={id === 'originals' ? '!py-0 sm:!py-0' : ''}>
                  {sections[id]}
                </Scene>
              ))}
              <FinalCTA />
            </main>
          </motion.div>
        </>
      )}

      <Suspense fallback={null}>
        <AnimatePresence>{resumeOpen && <ResumeModal key="resume" onClose={closeResume} />}</AnimatePresence>
      </Suspense>
    </LayoutGroup>
  );
}