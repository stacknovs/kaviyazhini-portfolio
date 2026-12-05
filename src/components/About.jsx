import { motion } from 'framer-motion';
import { profile } from '../data/portfolio';
import { EASE, SectionHeading, Tilt } from './fx';

/* ------------------------------------------------------------------ */
/* ABOUT CONTENT — edit the values below to change the About section. */
/* ------------------------------------------------------------------ */
const ABOUT = {
  role: 'Fashion Designer',
  displayName: 'KAVIYAZHINI',
  quote:
    'A creative Fashion Designer with a commerce background and professional training in fashion design, specializing in traditional wear, fabric painting, draping, and garment construction. Passionate about transforming creative ideas into unique designs while combining traditional craftsmanship with contemporary aesthetics.',
  author: 'Kaviyazhini M',
  facts: [
    { k: 'Experience', v: 'Fashion Designer', s: '1+ Year at Lans Bridal Couture · 1+ Year as a Freelance Fashion Designer ' },
    { k: 'Training', v: 'Diploma in Fashion Designing', s: 'DreamZone Institute · 2023–2024' },
    { k: 'Degree', v: 'B.Com – Co-operation', s: 'Vellalar College for Women · 2020–2023' },
    { k: 'Based in', v: 'Coimbatore, Tamil Nadu', s: 'India' },
  ],
  interests: ['Traditional Wear', 'Bridal Wear', 'Fabric Painting', 'Mandala Art', 'Garment Draping', 'Creative Outfit Development'],
  objective:
    'To build a successful career as a Fashion Designer by creating innovative, elegant, and thoughtfully designed garments while continuously enhancing my expertise in fashion design, textile art, pattern making, and garment construction. Eager to contribute creativity, technical skills, and attention to detail to deliver designs that blend traditional craftsmanship with contemporary fashion trends.',
};

export default function About() {
  return (
    <>
      <SectionHeading kicker="Who I Am" title="About Me" />
      <div className="gutter grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
        <motion.div
          className="mx-auto w-full max-w-md lg:max-w-none"
          initial={{ opacity: 0, scale: 0.88, filter: 'blur(12px)' }}
          whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 1.2, ease: EASE }}
        >
          <Tilt max={5} className="rounded-2xl">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl ring-1 ring-white/10">
              <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_30%,#5a0b1b,#14060a_60%,#07070a)]" />
              <div className="absolute inset-0 opacity-50 [background-image:repeating-linear-gradient(90deg,rgba(255,255,255,0.03)_0px,rgba(255,255,255,0.03)_1px,transparent_1px,transparent_28px)]" />
              <img
                src={profile.portrait.src}
                srcSet={profile.portrait.srcSet}
                sizes="(max-width: 1024px) 90vw, 40vw"
                alt={profile.portrait.alt}
                loading="lazy"
                decoding="async"
                className="absolute bottom-0 left-1/2 h-[92%] w-auto max-w-none -translate-x-1/2 object-contain object-bottom"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/90 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-crimson-2">{ABOUT.role}</p>
                  <p className="font-display text-3xl leading-none text-bone">{ABOUT.displayName}</p>
                </div>
              </div>
            </div>
          </Tilt>
        </motion.div>

        <div>
          <motion.p
            className="font-serif text-[clamp(1.4rem,2.8vw,2.3rem)] italic leading-[1.2] text-bone"
            initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: EASE }}
          >
            “{ABOUT.quote}”
          </motion.p>
          <p className="mt-4 text-sm text-mist">— {ABOUT.author}</p>

          <ul className="mt-10 grid gap-px overflow-hidden rounded-xl bg-white/10 sm:grid-cols-2">
            {ABOUT.facts.map((f, i) => (
              <li key={f.k} className="bg-ink-2 p-5">
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, ease: EASE, delay: i * 0.08 }}
                >
                  <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-smoke">{f.k}</p>
                  <p className="mt-2 text-base font-semibold text-bone">{f.v}</p>
                  <p className="mt-0.5 text-xs text-mist">{f.s}</p>
                </motion.div>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.28em] text-smoke">Areas of Interest</p>
            <div className="flex flex-wrap gap-2">
              {ABOUT.interests.map((i) => (
                <span key={i} className="glass rounded-full px-3 py-1.5 text-xs font-medium text-bone">
                  {i}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.28em] text-smoke">Career Objective</p>
            <p className="max-w-xl text-sm leading-relaxed text-mist">{ABOUT.objective}</p>
          </div>
        </div>
      </div>
    </>
  );
}