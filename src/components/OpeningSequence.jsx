import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useReducedMotionPref } from '../hooks/useMedia';

const TOP_TEXT = 'KAVIYAZHINI';
const MAIN_TEXT = 'PORTFOLIO';
const BOTTOM_TEXT = 'CREATIVE DESIGN · PERSONAL PORTFOLIO';

/* Timings (ms) — counted from the moment the font is ready. */
const REVEAL_AT = 2700; // site mounts behind the intro (everything on screen is still by now)
const EXIT_START = 3200; // title pushes toward the camera + fades
const FADE_START = 3500; // black overlay fades away
const INTRO_DURATION = 4050; // intro removed
const EXIT_SCALE = 2.4; // zoom amount (a big number looks cinematic but costs smoothness)

const letterVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function OpeningSequence({ onReveal, onDone }) {
  const reduced = useReducedMotionPref();

  const [ready, setReady] = useState(false); // display font loaded
  const [exiting, setExiting] = useState(false);
  const [fading, setFading] = useState(false);

  const finishedRef = useRef(false);
  const onDoneRef = useRef(onDone);
  const onRevealRef = useRef(onReveal);

  useEffect(() => {
    onDoneRef.current = onDone;
    onRevealRef.current = onReveal;
  }, [onDone, onReveal]);

  // Prevent duplicate completion
  const finish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    onDoneRef.current?.();
  }, []);

  // Wait for the heading font so the text never swaps (and jumps) while it is animating.
  useEffect(() => {
    let alive = true;
    const go = () => {
      if (alive) setReady(true);
    };
    const fallback = window.setTimeout(go, 1200);
    const load = document.fonts?.load ? document.fonts.load('120px "Bebas Neue"') : Promise.resolve();
    load.then(go, go);
    return () => {
      alive = false;
      window.clearTimeout(fallback);
    };
  }, []);

  // INTRO TIMING
  useEffect(() => {
    if (reduced) {
      finish();
      return undefined;
    }
    if (!ready) return undefined;

    const timers = [
      window.setTimeout(() => onRevealRef.current?.(), REVEAL_AT),
      window.setTimeout(() => setExiting(true), EXIT_START),
      window.setTimeout(() => setFading(true), FADE_START),
      window.setTimeout(finish, INTRO_DURATION),
    ];
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [reduced, ready, finish]);

  // KEYBOARD SKIP
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        finish();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [finish]);

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center overflow-hidden bg-black"
      style={{ opacity: fading ? 0 : 1, transition: 'opacity 0.5s ease' }}
      onClick={finish} // tap / click anywhere to skip
      role="dialog"
      aria-modal="true"
      aria-label="Kaviyazhini portfolio introduction"
    >
      {/* BACKGROUND PEARL ATMOSPHERE (static, no animation) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 48%, rgba(242,238,230,0.07) 0%, rgba(242,238,230,0.03) 35%, transparent 72%)',
        }}
      />

      {/* SECONDARY PEARL GLOW (static) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-40 w-[70vw] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: 'radial-gradient(ellipse, rgba(242,238,230,0.05), transparent 70%)' }}
      />

      {ready && (
        <>
          {/* CINEMATIC PEARL LIGHT BEAM */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-1/2 h-[2px] w-full"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(242,238,230,0.15) 25%, #f2eee6 50%, rgba(242,238,230,0.15) 75%, transparent 100%)',
              boxShadow: '0 0 24px rgba(242,238,230,0.5)',
              transformOrigin: 'center',
            }}
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: [0, 1, 1, 0], opacity: [0, 1, 0.7, 0] }}
            transition={{ duration: 1.7, delay: 0.2, times: [0, 0.45, 0.75, 1], ease: 'easeInOut' }}
          />

          {/* TITLE GROUP: one layer, pushed toward the camera at the end with a CSS transition */}
          <div
            className="relative z-10 flex flex-col items-center px-4 text-center"
            style={{
              transformOrigin: 'center center',
              willChange: 'transform, opacity',
              transition: 'transform 0.7s cubic-bezier(0.7, 0, 0.84, 0), opacity 0.7s ease-in',
              transform: exiting ? `scale(${EXIT_SCALE})` : 'scale(1)',
              opacity: exiting ? 0 : 1,
            }}
          >
            {/* TOP BRAND NAME */}
            <motion.p
              className="mb-5 font-sans text-xs font-semibold uppercase tracking-[0.65em] sm:text-base sm:tracking-[0.85em]"
              style={{ color: '#b9b5ac' }}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              {TOP_TEXT}
            </motion.p>

            {/* PORTFOLIO */}
            <motion.h1
              aria-label={MAIN_TEXT}
              className="flex whitespace-nowrap font-display leading-none text-bone"
              style={{ fontSize: 'clamp(4.5rem, 18vw, 15rem)', letterSpacing: '0.065em' }}
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { delayChildren: 1.0, staggerChildren: 0.075 } },
              }}
            >
              {MAIN_TEXT.split('').map((letter, index) => (
                <motion.span key={`${letter}-${index}`} aria-hidden="true" className="inline-block" variants={letterVariants}>
                  {letter}
                </motion.span>
              ))}
            </motion.h1>

            {/* RED SIGNATURE LINE */}
            <motion.div
              className="relative mt-6 h-[2px] w-[min(55vw,500px)] overflow-hidden rounded-full"
              style={{ background: 'rgba(242,238,230,0.12)' }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.4, delay: 1.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background: 'linear-gradient(90deg, transparent, #f2eee6, transparent)',
                  boxShadow: '0 0 15px rgba(242,238,230,0.5)',
                }}
              />
            </motion.div>

            {/* BOTTOM TAGLINE */}
            <motion.p
              className="mt-6 font-sans text-[9px] font-medium uppercase tracking-[0.35em] sm:text-[10px] sm:tracking-[0.5em]"
              style={{ color: 'rgba(220,216,208,0.55)' }}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 2.1 }}
            >
              {BOTTOM_TEXT}
            </motion.p>
          </div>
        </>
      )}
    </div>
  );
}