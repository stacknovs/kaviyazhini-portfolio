import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useReducedMotionPref } from '../hooks/useMedia';

/* ------------------------------------------------------------------ */
/* INTRO — plays every time the site loads.                           */
/* Edit the texts below. Set TOP_TEXT or BOTTOM_TEXT to '' to hide it. */
/* Timings are in milliseconds.                                        */
/* ------------------------------------------------------------------ */
const TOP_TEXT = 'KAVIYAZHINI';
const WORD = 'PORTFOLIO';
const BOTTOM_TEXT = '';
const ZOOM_AT = 3300; // everything flies toward the camera
const DONE_AT = 4200; // main portfolio opens

const RIBBONS = [
  { top: '36%', delay: 1.45 },
  { top: '50%', delay: 1.6 },
  { top: '64%', delay: 1.75 },
];

export default function OpeningSequence({ onDone }) {
  const reduced = useReducedMotionPref();
  const [phase, setPhase] = useState('in');

  useEffect(() => {
    if (reduced) {
      onDone();
      return undefined;
    }
    const zoom = window.setTimeout(() => setPhase('out'), ZOOM_AT);
    const done = window.setTimeout(onDone, DONE_AT);
    return () => {
      window.clearTimeout(zoom);
      window.clearTimeout(done);
    };
  }, [reduced, onDone]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') onDone();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onDone]);

  const out = phase === 'out';

  return (
    <motion.div
      className="fixed inset-0 z-[120] flex items-center justify-center overflow-hidden bg-black"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      role="dialog"
      aria-label="Portfolio intro"
    >
      {/* crimson glow behind the word */}
      <motion.div
        aria-hidden
        className="absolute inset-0"
        style={{ background: 'radial-gradient(55% 45% at 50% 50%, rgba(229,19,43,0.30), transparent 70%)' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: out ? 0 : 1 }}
        transition={{ duration: 1.2, delay: out ? 0 : 0.9 }}
      />

      {/* light ribbons sweeping across */}
      {RIBBONS.map((r) => (
        <motion.span
          key={r.top}
          aria-hidden
          className="absolute left-0 h-px w-full origin-left bg-gradient-to-r from-transparent via-crimson-2 to-transparent"
          style={{ top: r.top }}
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: [0, 1, 1], opacity: [0, 1, 0] }}
          transition={{ duration: 1.4, delay: r.delay, times: [0, 0.5, 1], ease: 'easeOut' }}
        />
      ))}

      {/* everything below zooms out together at the end */}
      <motion.div
        className="relative z-10 flex flex-col items-center px-4 text-center"
        initial={{ scale: 1, opacity: 1 }}
        animate={out ? { scale: 12, opacity: 0, filter: 'blur(14px)' } : { scale: 1, opacity: 1, filter: 'blur(0px)' }}
        transition={out ? { duration: 0.9, ease: [0.7, 0, 0.84, 0] } : { duration: 0 }}
      >
        {TOP_TEXT && (
          <motion.p
            className="mb-4 font-sans text-[11px] font-semibold uppercase tracking-[0.5em] text-mist sm:text-sm sm:tracking-[0.7em]"
            initial={{ opacity: 0, y: -14, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            {TOP_TEXT}
          </motion.p>
        )}

        <h1
          aria-label={WORD}
          className="flex font-display leading-none text-bone [text-shadow:0_0_40px_rgba(229,19,43,0.55)]"
          style={{ fontSize: 'clamp(3rem, 13vw, 11rem)', letterSpacing: '0.06em' }}
        >
          {WORD.split('').map((ch, i) => (
            <motion.span
              key={`${ch}-${i}`}
              aria-hidden
              className="inline-block origin-bottom"
              initial={{ opacity: 0, y: 40, scaleY: 1.8, filter: 'blur(14px)' }}
              animate={{ opacity: 1, y: 0, scaleY: 1, filter: 'blur(0px)' }}
              transition={{ duration: 0.8, delay: 0.45 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
            >
              {ch}
            </motion.span>
          ))}
        </h1>

        {/* red underline */}
        <motion.div
          aria-hidden
          className="mt-4 h-[3px] w-[min(60vw,640px)] origin-left rounded bg-crimson shadow-[0_0_24px_rgba(229,19,43,0.8)]"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.9, delay: 1.5, ease: [0.22, 1, 0.36, 1] }}
        />

        {BOTTOM_TEXT && (
          <motion.p
            className="mt-5 max-w-[90vw] font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-bone/85 sm:text-xs sm:tracking-[0.34em]"
            initial={{ opacity: 0, y: 14, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.9, delay: 2.0, ease: [0.22, 1, 0.36, 1] }}
          >
            {BOTTOM_TEXT}
          </motion.p>
        )}
      </motion.div>

      <button
        type="button"
        onClick={onDone}
        className="absolute bottom-6 right-4 z-20 rounded-full border border-white/20 px-4 py-2 font-sans text-[11px] font-semibold tracking-[0.2em] text-mist transition hover:border-white/60 hover:text-bone"
      >
        SKIP
      </button>
    </motion.div>
  );
}