import { useLayoutEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { useDesktop, useReducedMotionPref } from '../hooks/useMedia';
import { EASE, RevealText } from './fx';
import { PosterBackdrop } from './Poster';

/* Card colour palettes */
const crimson = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

/* ------------------------------------------------------------------ */
/* COLLECTION CONTENT — one project (Cinnamon) told in chapters.      */
/* Add outfit photos later: set `image: '/assets/your-photo.webp'`.   */
/* ------------------------------------------------------------------ */
const COLLECTION = {
  kicker: 'Featured Collection',
  title: 'CINNAMON',
  subtitle: 'A Traditional Wear Collection',
  intro:
    'Inspired by the warm, earthy shades of cinnamon sticks and the intricate beauty of mandala art. Told here in five chapters.',
  designType: 'Traditional Wear',
  components: [
    'Crop blouse with sweetheart neckline',
    'Elbow-length sleeves with Aari work',
    'Plain skirt',
    'Shawl featuring mandala-inspired fabric painting',
  ],
};

const CHAPTERS = [
  {
    label: 'Design Inspiration',
    title: 'The Inspiration',
    body: 'Inspired by the warm, earthy shades of cinnamon sticks and the intricate beauty of mandala art, the outfit reflects elegance, creativity and cultural aesthetics.',
    tags: ['Cinnamon colours', 'Mandala art'],
    palette: amber,
    image: '',
  },
  {
    label: 'Crop blouse',
    title: 'The Blouse',
    body: 'The crop blouse features a sweetheart neckline and elbow-length sleeves embellished with Aari work.',
    tags: ['Sweetheart neckline', 'Elbow-length sleeves', 'Aari work'],
    palette: crimson,
    image: '',
  },
  {
    label: 'Fabric painting',
    title: 'The Shawl',
    body: 'The shawl is decorated with mandala-inspired fabric painting.',
    tags: ['Fabric painting', 'Mandala art'],
    palette: violet,
    image: '',
  },
  {
    label: 'Plain skirt',
    title: 'The Skirt',
    body: 'The skirt is kept plain to balance the overall look and highlight the artistic detailing.',
    tags: ['Plain skirt', 'Balanced look'],
    palette: jade,
    image: '',
  },
  {
    label: 'The Concept',
    title: 'The Concept',
    body: 'Traditional elegance with artistic fabric detailing. Cinnamon-inspired colours combined with mandala artwork create a distinctive traditional look.',
    tags: ['Traditional wear', 'Artistic detailing'],
    palette: ocean,
    image: '',
  },
];

/**
 * On desktop the section pins and scrolls sideways like a title sequence.
 * On touch / small screens / reduced motion it becomes a native swipe rail.
 */
export default function Originals() {
  const desktop = useDesktop();
  const reduced = useReducedMotionPref();
  return desktop && !reduced ? <PinnedCollection /> : <RailCollection />;
}

function Intro() {
  return (
    <div className="flex w-full shrink-0 flex-col justify-center lg:w-[34vw]">
      <p className="mb-3 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-crimson-2">
        <span className="h-px w-8 bg-crimson-2" /> {COLLECTION.kicker}
      </p>
      <RevealText as="h2" text={COLLECTION.title} className="font-display text-[clamp(3.5rem,9vw,8rem)] leading-[0.85] text-bone" />
      <p className="mt-3 text-sm font-semibold uppercase tracking-[0.28em] text-bone/80">{COLLECTION.subtitle}</p>
      <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-mist">{COLLECTION.intro}</p>
      <p className="mt-6 hidden text-xs tracking-[0.24em] text-smoke lg:block">SCROLL TO BROWSE →</p>
    </div>
  );
}

function ChapterCard({ chapter, index }) {
  const { palette } = chapter;
  return (
    <motion.article
      className="group relative flex aspect-[3/4] w-[78vw] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-2xl ring-1 ring-white/10 sm:w-[46vw] lg:aspect-auto lg:h-[66vh] lg:w-[28vw]"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px -5% 0px 0px' }}
      transition={{ duration: 0.8, ease: EASE, delay: Math.min(index, 3) * 0.06 }}
    >
      <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
        <PosterBackdrop palette={palette} />
      </div>
      {chapter.image && <img src={chapter.image} alt={chapter.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />}
      <span
        aria-hidden
        className="text-outline pointer-events-none absolute -right-2 top-2 select-none font-display leading-none"
        style={{ fontSize: 'clamp(7rem, 16vw, 12rem)' }}
      >
        {String(index + 1).padStart(2, '0')}
      </span>
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

      <div className="relative flex items-center justify-between p-5 sm:p-6">
        <span className="text-[10px] font-bold uppercase tracking-[0.32em] text-bone/80">Chapter {String(index + 1).padStart(2, '0')}</span>
        <span className="rounded border border-white/25 px-1.5 py-px text-[10px] font-bold tracking-wider text-bone">CINNAMON</span>
      </div>

      <div className="relative p-5 sm:p-6">
        <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.26em]" style={{ color: palette.accent }}>
          {chapter.label}
        </p>
        <h3 className="font-display text-[clamp(2.6rem,5vw,4.2rem)] leading-[0.88] tracking-wide text-bone">{chapter.title}</h3>
        <p className="mt-3 max-w-md text-[14px] leading-relaxed text-bone/80">{chapter.body}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {chapter.tags.map((t) => (
            <span key={t} className="glass rounded-full px-2.5 py-1 text-[11px] font-medium text-bone">
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

function Summary() {
  return (
    <div className="flex aspect-[3/4] w-[78vw] shrink-0 snap-start flex-col justify-center gap-5 rounded-2xl border border-dashed border-white/15 p-6 sm:w-[46vw] lg:aspect-auto lg:h-[66vh] lg:w-[26vw]">
      <p className="text-[10px] font-bold uppercase tracking-[0.32em] text-crimson-2">The Outfit</p>
      <p className="font-display text-4xl leading-none tracking-wide text-bone">Design Type: {COLLECTION.designType}</p>
      <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-smoke">Outfit components</p>
      <ul className="space-y-3">
        {COLLECTION.components.map((c) => (
          <li key={c} className="flex items-start gap-3 text-sm text-bone/85">
            <span className="text-crimson-2">✓</span>
            {c}
          </li>
        ))}
      </ul>
    </div>
  );
}

function PinnedCollection() {
  const wrap = useRef(null);
  const track = useRef(null);
  const [dist, setDist] = useState(0);
  const distMV = useMotionValue(0);

  useLayoutEffect(() => {
    const measure = () => {
      if (!track.current) return;
      const d = Math.max(0, track.current.scrollWidth - window.innerWidth);
      setDist(d);
      distMV.set(d);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [distMV]);

  const { scrollYProgress } = useScroll({ target: wrap, offset: ['start start', 'end end'] });
  const raw = useTransform([scrollYProgress, distMV], ([p, d]) => -p * d);
  const x = useSpring(raw, { stiffness: 120, damping: 30, mass: 0.4 });
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={wrap} style={{ height: `calc(100vh + ${dist}px)` }} className="relative">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(50%_60%_at_70%_50%,rgba(229,19,43,0.10),transparent_70%)]" />
        <motion.div ref={track} style={{ x }} className="gutter relative flex items-center gap-8 pr-[12vw]" data-cursor="drag">
          <Intro />
          {CHAPTERS.map((c, i) => (
            <ChapterCard key={c.title} chapter={c} index={i} />
          ))}
          <Summary />
        </motion.div>
        <div className="gutter absolute inset-x-0 bottom-8 flex items-center gap-4">
          <span className="text-[10px] font-bold tracking-[0.3em] text-smoke">CINNAMON</span>
          <div className="h-[2px] flex-1 overflow-hidden rounded bg-white/10">
            <motion.div className="h-full origin-left bg-crimson" style={{ scaleX: bar }} />
          </div>
        </div>
      </div>
    </div>
  );
}

function RailCollection() {
  return (
    <div className="py-6">
      <div className="gutter mb-6">
        <Intro />
      </div>
      <motion.div
        className="rail gutter flex snap-x snap-mandatory gap-4 overflow-x-auto pb-6"
        initial={{ opacity: 0, x: 60 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: EASE }}
      >
        {CHAPTERS.map((c, i) => (
          <ChapterCard key={c.title} chapter={c} index={i} />
        ))}
        <Summary />
      </motion.div>
    </div>
  );
}