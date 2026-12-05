import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { useSmoothScroll } from '../hooks/smoothScroll';
import { SeriesMark } from './Poster';
import { EASE } from './fx';

/** Navbar links. `id` is the section id on the page the link scrolls to. */
const NAV_LINKS = [
  { id: 'top', label: 'HOME' },
  { id: 'about', label: 'ABOUT' },
  // Skills link goes to Top Picks (first of the two) and stays highlighted through Skills
  { id: 'picks', label: 'SKILLS', match: ['skills'] },
  { id: 'story', label: 'EXPERIENCE' },
  { id: 'originals', label: 'PROJECTS' },
  { id: 'moments', label: 'SERVICES' },
  { id: 'contact', label: 'CONTACT' },
];

const isActive = (l, active) => l.id === active || (l.match ? l.match.includes(active) : false);

export default function Navbar() {
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [active, setActive] = useState('top');
  const { scrollTo } = useSmoothScroll();

 const anchor = useRef(0);
  useMotionValueEvent(scrollY, 'change', (y) => {
    setSolid(y > 40);
    const phone = window.innerWidth < 768;
    if (!phone || mobileNav || y < 400) {
      setHidden(false);
      anchor.current = y;
      return;
    }
    const diff = y - anchor.current;
    if (diff > 12) {
      setHidden(true);
      anchor.current = y;
    } else if (diff < -12) {
      setHidden(false);
      anchor.current = y;
    }
  });

  useEffect(() => {
    const ids = NAV_LINKS.flatMap((l) => [l.id, ...(l.match ?? [])]);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // Logo click: reload the whole portfolio from the top (Home).
  const goHome = () => {
    try {
      window.history.scrollRestoration = 'manual';
    } catch {
      /* ignore */
    }
    window.scrollTo(0, 0);
    window.location.reload();
  };

  const go = (id) => {
    const headerH = window.innerWidth >= 768 ? 72 : 64;
    scrollTo(`#${id}`, { offset: id === 'top' ? 0 : -headerH });
  };

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-[60]"
      animate={{ y: hidden ? '-100%' : '0%' }}
      transition={{ duration: 0.45, ease: EASE }}
    >
      <div
        className={`gutter flex h-16 items-center justify-between gap-6 transition-[background,backdrop-filter] duration-500 md:h-[72px] lg:grid lg:grid-cols-[1fr_auto_1fr] ${
          solid || mobileNav ? 'bg-ink/80 backdrop-blur-xl' : 'bg-gradient-to-b from-black/80 to-transparent'
        }`}
      >
        {/* left: logo */}
        <div className="flex items-center lg:justify-self-start">
          <button type="button" onClick={goHome} className="text-[22px] transition hover:scale-105" aria-label="Kaviyazhini — reload home">
            <SeriesMark />
          </button>
        </div>

        {/* center: links */}
        <nav className="hidden items-center gap-8 lg:flex xl:gap-14 2xl:gap-20" aria-label="Sections">
          {NAV_LINKS.map((l) => (
            <NavLink key={l.id} label={l.label} active={isActive(l, active)} onClick={() => go(l.target ?? l.id)} />
          ))}
        </nav>

        {/* right: button + mobile menu toggle */}
        <div className="flex items-center gap-3 lg:justify-self-end">
          <button
            type="button"
            onClick={() => go('contact')}
            className="hidden rounded-full border border-white/15 px-4 py-1.5 text-xs font-semibold tracking-[0.14em] text-bone transition hover:border-crimson-2 hover:text-crimson-2 sm:block"
          >
            LET&apos;S BUILD
          </button>
          <button
            type="button"
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
            aria-label={mobileNav ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileNav}
            onClick={() => setMobileNav((v) => !v)}
          >
            <motion.span className="block h-0.5 w-5 bg-bone" animate={{ rotate: mobileNav ? 45 : 0, y: mobileNav ? 4 : 0 }} />
            <motion.span className="block h-0.5 w-5 bg-bone" animate={{ rotate: mobileNav ? -45 : 0, y: mobileNav ? -4 : 0 }} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileNav && (
          <motion.nav
            aria-label="Sections"
            className="gutter border-b border-white/5 bg-ink/95 pb-6 pt-2 backdrop-blur-xl lg:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            {NAV_LINKS.map((l, i) => (
              <motion.button
                key={l.id}
                type="button"
                onClick={() => go(l.target ?? l.id)}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 * i }}
                className={`block w-full py-3 text-left font-display text-3xl tracking-wide ${
                  isActive(l, active) ? 'text-crimson-2' : 'text-bone'
                }`}
              >
                {l.label}
              </motion.button>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function NavLink({ label, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative text-[13px] font-medium transition ${active ? 'text-bone' : 'text-mist hover:text-bone'}`}
    >
      {label}
      {active && (
        <motion.span layoutId="nav-underline" className="absolute -bottom-1.5 left-0 right-0 h-[2px] rounded bg-crimson" />
      )}
    </button>
  );
}