import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useSmoothScroll } from '../hooks/smoothScroll';
import { EASE, Magnetic, Particles } from './fx';
import { SeriesMark } from './Poster';

/* ------------------------------------------------------------------ */
/* CONTACT CONTENT — currently DUMMY links. Replace with real ones.   */
/* Leave a value as '' to hide that button.                           */
/* ------------------------------------------------------------------ */
const CONTACT = {
  name: 'KAVIYAZHINI',
  role: 'Fashion Designer',
  location: 'Coimbatore, Tamil Nadu, India',
  intro: "Available for freelance work: bridal wear, traditional outfits or a custom design. Let's bring your idea to life.",
  linkedin: 'https://www.linkedin.com/in/your-profile',
  github: 'https://github.com/stacknovs',
  instagram: 'https://www.instagram.com/your_handle',
  email: 'kaviyazhini.m@example.com',
  whatsapp: '', // country code + number, digits only e.g. '91XXXXXXXXXX'
};

function buildChannels(c) {
  const list = [];
  if (c.linkedin) list.push({ label: 'LinkedIn', href: c.linkedin, cursor: 'link' });
  if (c.github) list.push({ label: 'GitHub', href: c.github, cursor: 'link' });
  if (c.instagram) list.push({ label: 'Instagram', href: c.instagram, cursor: 'link' });
  if (c.email) list.push({ label: 'Email', href: `mailto:${c.email}?subject=${encodeURIComponent('Design enquiry')}`, cursor: 'link' });
  if (c.phone) list.push({ label: 'Call', href: `tel:${c.phone}`, cursor: 'link' });
  if (c.whatsapp) list.push({ label: 'WhatsApp', href: `https://wa.me/${c.whatsapp.replace(/\D/g, '')}`, cursor: 'link' });
  return list;
}

export default function FinalCTA() {
  const ref = useRef(null);
  const { scrollTo } = useSmoothScroll();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.2'] });
  const spacing = useTransform(scrollYProgress, [0, 1], ['0.6em', '0.02em']);
  const blur = useTransform(scrollYProgress, [0, 1], ['blur(16px)', 'blur(0px)']);
  const opacity = useTransform(scrollYProgress, [0.1, 0.9], [0, 1]);

  const channels = buildChannels(CONTACT);

  return (
    <section id="contact" ref={ref} className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-4 py-24 text-center">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_60%,rgba(229,19,43,0.18),transparent_70%)]" />
      <Particles count={36} />

      <motion.p
        className="relative mb-6 text-[11px] font-bold uppercase tracking-[0.5em] text-crimson-2"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        Get in touch
      </motion.p>
      <motion.h2
        className="relative max-w-6xl font-display leading-[0.85] text-bone"
        style={{ fontSize: 'clamp(3rem, 11vw, 10rem)', letterSpacing: spacing, filter: blur, opacity }}
      >
        LET&apos;S CREATE
        <br />
        TOGETHER
      </motion.h2>
      <p className="relative mt-8 max-w-xl text-base leading-relaxed text-mist">{CONTACT.intro}</p>

      <motion.div
        className="relative mt-10"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
      >
        <p className="font-sans text-2xl font-semibold tracking-[0.2em] text-bone sm:text-3xl">{CONTACT.name}</p>
        <p className="mt-2 text-xs font-semibold tracking-[0.4em] text-mist sm:text-sm">{CONTACT.role.toUpperCase()}</p>
        <p className="mt-4 flex items-center justify-center gap-2 text-sm text-mist">
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
          {CONTACT.location}
        </p>
      </motion.div>

      {channels.length > 0 && (
        <motion.div
          className="relative mt-10 flex flex-wrap justify-center gap-3"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          transition={{ staggerChildren: 0.08, delayChildren: 0.35 }}
        >
          {channels.map((c) => (
            <motion.div key={c.label} variants={{ hidden: { opacity: 0, y: 20, scale: 0.9 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: EASE } } }}>
              <Magnetic>
                <a
                  href={c.href}
                  target={c.href.startsWith('http') ? '_blank' : undefined}
                  rel={c.href.startsWith('http') ? 'noreferrer' : undefined}
                  data-cursor={c.cursor}
                  className="flex min-h-12 items-center gap-2 rounded-full border border-white/25 px-7 text-sm font-bold tracking-[0.12em] text-bone transition hover:border-bone hover:bg-white/10"
                >
                  {c.label.toUpperCase()}
                  <span className="text-mist">↗</span>
                </a>
              </Magnetic>
            </motion.div>
          ))}
        </motion.div>
      )}

      <div className="relative mt-16 flex flex-wrap justify-center gap-6 text-xs font-semibold tracking-[0.24em] text-smoke">
        <button type="button" onClick={() => scrollTo(0, { offset: 0 })} className="hover:text-bone">
          ↑ BACK TO TOP
        </button>
      </div>

      <footer className="absolute inset-x-0 bottom-0 px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-center">
        <div className="mb-2 text-base">
          <SeriesMark />
        </div>
        <p className="text-[11px] leading-relaxed text-smoke">
          © {new Date().getFullYear()} Kaviyazhini. Fashion designer based in Coimbatore, Tamil Nadu.
        </p>
      </footer>
    </section>
  );
}