import { useRef } from 'react';
import { motion } from 'framer-motion';
import { EASE, SectionHeading } from './fx';
import { PosterBackdrop } from './Poster';
import { RailButtons } from './Rail';

/* Card colour palettes */
const crimson = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

/* ------------------------------------------------------------------ */
/* TOP 10 CONTENT — edit label / title / detail to change the cards.  */
/* ------------------------------------------------------------------ */
const PICKS = [
  { label: 'Signature project', title: 'Cinnamon Collection', detail: 'Traditional wear • Mandala art inspired', palette: amber },
  { label: 'Work experience', title: 'Lans Bridal Couture', detail: 'Fashion Designer • 2+ Year', palette: crimson },
  { label: 'Professional training', title: 'Fashion Design Diploma', detail: 'DreamZone Institute • 2023–2024', palette: violet },
  { label: 'Signature craft', title: 'Aari Work', detail: 'Cinnamon blouse sleeves • Bridal orders', palette: jade },
  { label: 'Art on fabric', title: 'Fabric Painting', detail: 'Mandala-inspired shawl', palette: ocean },
  { label: 'Core skill', title: 'Garment Draping', detail: 'Also an area of interest', palette: amber },
  { label: 'Specialisation', title: 'Bridal Wear', detail: 'From customer brief to finished outfit', palette: crimson },
  { label: 'Design inspiration', title: 'Mandala Art', detail: 'The idea behind Cinnamon', palette: violet },
  { label: 'Beyond fashion', title: 'Mehndi Art', detail: 'Portrait drawing • Nail art', palette: jade },
  { label: 'Styling', title: 'Outfit Styling', detail: 'Jewellery selection & making • Basic makeup', palette: ocean },
];

export default function TopPicks() {
  const rail = useRef(null);
  return (
    <>
      <SectionHeading kicker="Top 10 · Highlights" title="Kaviiee's Top Picks" />
      <div className="group/rail relative">
        <div ref={rail} className="rail gutter flex snap-x snap-mandatory gap-2 overflow-x-auto py-6">
          {PICKS.map((pick, i) => (
            <motion.div
              key={pick.title}
              className="group relative flex h-[260px] shrink-0 snap-start items-end sm:h-[300px]"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '0px -5% 0px 0px' }}
              transition={{ duration: 0.7, delay: Math.min(i, 5) * 0.06, ease: EASE }}
            >
              <span
                aria-hidden
                className="text-outline -mr-6 select-none font-display leading-[0.78] transition duration-500 group-hover:[-webkit-text-stroke-color:rgba(255,61,90,0.85)] sm:-mr-8"
                style={{ fontSize: i === 9 ? 'clamp(9rem, 22vw, 15rem)' : 'clamp(11rem, 26vw, 19rem)', letterSpacing: i === 9 ? '-0.06em' : 0 }}
              >
                {i + 1}
              </span>
              <div className="relative z-10 h-[85%] w-[150px] overflow-hidden rounded-lg shadow-[-12px_0_30px_rgba(0,0,0,0.7)] ring-1 ring-white/10 transition duration-500 group-hover:-translate-y-2 group-hover:ring-white/30 sm:w-[180px]">
                <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                  <PosterBackdrop palette={pick.palette} />
                </div>
                <div className="absolute inset-0 flex flex-col justify-between p-3.5">
                  <span className="text-[9px] font-bold uppercase tracking-[0.26em] text-bone/70">{pick.label}</span>
                  <div>
                    <p className="font-display text-[1.75rem] leading-[0.92] tracking-wide text-bone">{pick.title}</p>
                    <p className="mt-1.5 text-[11px] leading-snug text-mist">{pick.detail}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <RailButtons rail={rail} />
      </div>
    </>
  );
}