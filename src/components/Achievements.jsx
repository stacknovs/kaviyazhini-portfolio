import { motion } from 'framer-motion';
import { useSmoothScroll } from '../hooks/smoothScroll';
import { EASE, SectionHeading, Tilt } from './fx';

/* ------------------------------------------------------------------ */
/* SERVICES CONTENT — edit the values below to change the cards.      */
/*   laurel = small label on top, title = big heading,                */
/*   org = gold line under the title, detail = description.           */
/* ------------------------------------------------------------------ */
const SERVICES = [
  {
    id: 'neckline-patterns',
    laurel: 'Design',
    title: 'Neckline & Patterns',
    org: 'Made for your design',
    detail: 'Custom necklines and patterns, created for the outfit you have in mind.',
  },
  {
    id: 'fabric-choice',
    laurel: 'Material',
    title: 'Fabric Choice',
    org: 'Guidance',
    detail: 'Help choosing the right fabric for your dress, so it suits the design you want.',
  },
  {
    id: 'dress-detailing',
    laurel: 'Collection',
    title: 'Dress Detailing',
    org: 'For brand collections',
    detail: 'Ideas on what can be done on the dress, and how it can work as part of a brand collection.',
  },
  {
    id: 'pattern-sheets',
    laurel: 'Technical',
    title: 'Pattern Sheets',
    org: 'For brands',
    detail: 'Need a pattern sheet for your brand? I prepare it separately and hand it over.',
  },
  {
    id: 'custom-sizing',
    laurel: 'Fit',
    title: 'Custom Sizing',
    org: 'To your measurements',
    detail: 'Outfits made to the size you specify.',
  },
  {
    id: 'hand-work',
    laurel: 'Craft',
    title: 'Aari & Embroidery',
    org: 'Hand work',
    detail: 'Detailed Aari and embroidery work to bring your design to life.',
  },
];


function Laurel({ side }) {
  return (
    <svg viewBox="0 0 30 64" className={`h-14 w-auto text-[#d9b46a] ${side === 'r' ? '-scale-x-100' : ''}`} aria-hidden>
      <path d="M26 62C10 52 4 36 8 4" fill="none" stroke="currentColor" strokeWidth="1.4" />
      {[10, 18, 26, 34, 42, 50].map((y, i) => (
        <ellipse key={y} cx={i < 2 ? 9 : 8 + i * 1.6} cy={y} rx="5" ry="2.2" fill="currentColor" opacity="0.85" transform={`rotate(-40 ${8 + i * 1.6} ${y})`} />
      ))}
    </svg>
  );
}

export default function Achievements() {
  const { scrollTo } = useSmoothScroll();
  return (
    <>
      <SectionHeading kicker="What I offer" title="My Services" />

      <div className="gutter grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 [perspective:1400px]">
        {SERVICES.map((a, i) => (
          <motion.div
            key={a.id}
            initial={{ opacity: 0, y: 50, rotateX: 18 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, margin: '-8% 0px' }}
            transition={{ duration: 0.9, delay: i * 0.08, ease: EASE }}
          >
            <Tilt max={8} className="group h-full rounded-2xl">
              <article className="relative flex h-full min-h-[340px] flex-col items-center overflow-hidden rounded-2xl bg-[radial-gradient(120%_80%_at_50%_0%,#2a1f10,#0d0b08_60%,#07070a)] px-5 pb-6 pt-8 text-center ring-1 ring-[#d9b46a]/20 transition duration-500 group-hover:ring-[#d9b46a]/60">
                <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#d9b46a]/70 to-transparent" />
                <div aria-hidden className="absolute -top-24 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-[#d9b46a]/10 blur-3xl transition duration-700 group-hover:bg-[#d9b46a]/25" />
                <div className="relative flex items-center gap-1">
                  <Laurel side="l" />
                  <div className="px-1">
                    <p className="text-[9px] font-bold uppercase leading-tight tracking-[0.24em] text-[#d9b46a]">{a.laurel}</p>
                  </div>
                  <Laurel side="r" />
                </div>
                <h3 className="relative mt-6 font-display text-[2.1rem] leading-[0.92] tracking-wide text-bone">{a.title}</h3>
                <p className="relative mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#d9b46a]">{a.org}</p>
                <p className="relative mt-4 text-[13px] leading-relaxed text-bone/70">{a.detail}</p>
              </article>
            </Tilt>
          </motion.div>
        ))}
      </div>
      {/* closing note + scroll-to-contact arrow */}
      <motion.div
        className="gutter mt-16 flex flex-col items-center text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.9, ease: EASE }}
      >
        <p className="max-w-3xl font-serif text-[clamp(1.6rem,3.2vw,2.6rem)] italic leading-tight text-bone">Every order is made around your requirement.</p>
<p className="mt-4 max-w-xl text-[15px] leading-relaxed text-mist">
  Tell me what you need, and I'll take care of the rest.
</p>
        <button
          type="button"
          onClick={() => scrollTo('#contact', { offset: -64 })}
          data-cursor="link"
          aria-label="Go to the contact section"
          className="group mt-8 flex flex-col items-center gap-3"
        >
          <span className="text-xs font-semibold tracking-[0.3em] text-bone">CONTACT ME</span>
          <motion.span
            className="flex h-12 w-12 items-center justify-center rounded-full border border-[#d9b46a]/50 text-[#d9b46a] transition group-hover:border-[#d9b46a] group-hover:bg-[#d9b46a] group-hover:text-ink"
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M12 5v14" />
              <path d="m6 13 6 6 6-6" />
            </svg>
          </motion.span>
        </button>
      </motion.div>
    </>
  );
}