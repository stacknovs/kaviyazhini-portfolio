import { useRef } from 'react';
import { motion } from 'framer-motion';
import { EASE, SectionHeading } from './fx';
import { PosterBackdrop } from './Poster';
import { RailButtons } from './Rail';

/* Card colour palettes */
const pearl = { from: '#161616', via: '#3a3936', to: '#080808', accent: '#f2eee6' };
const graphite = { from: '#111111', via: '#2c2c2b', to: '#070707', accent: '#d9d4c9' };
const ash = { from: '#141414', via: '#4a4843', to: '#080808', accent: '#e8e3d8' };
const slate = { from: '#0f0f10', via: '#33332f', to: '#060606', accent: '#bfb9ac' };
const onyx = { from: '#0c0c0c', via: '#262626', to: '#050505', accent: '#cfc9bc' };

/* ------------------------------------------------------------------ */
/* TOP 10 CONTENT — edit label / title / detail to change the cards.  */
/* ------------------------------------------------------------------ */
const PICKS = [
  { label: 'Signature project', title: 'Cinnamon Collection', detail: 'Traditional wear • Mandala art inspired', palette: graphite },
  { label: 'Work experience', title: 'Lans Bridal Couture', detail: 'Fashion Designer • 2+ Year', palette: pearl },
  { label: 'Professional training', title: 'Fashion Design Diploma', detail: 'DreamZone Institute • 2023–2024', palette: slate },
  { label: 'Signature craft', title: 'Aari Work', detail: 'Cinnamon blouse sleeves • Bridal orders', palette: onyx },
  { label: 'Art on fabric', title: 'Fabric Painting', detail: 'Mandala-inspired shawl', palette: ash },
  { label: 'Core skill', title: 'Garment Draping', detail: 'Also an area of interest', palette: graphite },
  { label: 'Specialisation', title: 'Bridal Wear', detail: 'From customer brief to finished outfit', palette: pearl },
  { label: 'Design inspiration', title: 'Mandala Art', detail: 'The idea behind Cinnamon', palette: slate },
  { label: 'Beyond fashion', title: 'Mehndi Art', detail: 'Portrait drawing • Nail art', palette: onyx },
  { label: 'Styling', title: 'Outfit Styling', detail: 'Jewellery selection & making • Basic makeup', palette: ash },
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
                className="text-outline -mr-6 select-none font-display leading-[0.78] transition duration-500 group-hover:[-webkit-text-stroke-color:rgba(242,238,230,0.85)] sm:-mr-8"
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