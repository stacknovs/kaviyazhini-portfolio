import { useState } from 'react';
import { motion } from 'framer-motion';
import { profile } from '../data/portfolio';
import { EASE, Magnetic, SectionHeading } from './fx';

/* ------------------------------------------------------------------ */
/* THE FULL STORY CONTENT — edit the values below to change the text. */
/* email / linkedin / github below are DUMMY placeholders.            */
/* ------------------------------------------------------------------ */
const STORY = {
  name: 'Kaviyazhini M',
  email: 'yazhinikavi807@gmail.com',
  linkedin: 'https://www.linkedin.com/in/kaviyazhini-m/',
  github: 'https://github.com/stacknovs',
  education: [
    { school: 'DreamZone Institute', place: '', period: '2023 – 2024', degree: 'Diploma in Fashion Designing' },
    { school: 'Vellalar College for Women', place: '', period: '2020 – 2023', degree: 'Bachelor of Commerce (B.Com – Co-operation)' },
  ],
  experience: [
    {
      company: 'Freelance (Self Employed)',
      role: 'Fashion Designer',
      period: 'DEC 2025 - PRESENT',
      points: [
        'Create customized bridal and traditional wear designs based on individual customer preferences and requirements.',
        'Design detailed pencil sketches, artistic illustrations, and creative concepts for personalized fashion projects.',
        'Execute premium Aari embroidery designs, fabric painting, and customized Mehendi patterns.',
        'Manage freelance projects independently, from initial design consultation to final execution.',
        'Coordinate with Aari artisans and master tailors to ensure quality, design accuracy, and timely delivery.',
      ],
    },
    {
      company: 'Lans Bridal Couture, Coimbatore',
      role: 'Fashion Designer',
      period: 'SEP 2024 - NOV 2025',
      points: [
        'Consulted with bridal customers to understand their design preferences and customized requirements.',
        'Managed customer orders and coordinated design details to ensure accurate execution.',
        'Supervised and coordinated Aari workers to maintain workflow and embroidery quality.',
        'Communicated design specifications and garment details to master tailors for accurate construction.',
        'Coordinated bridal order execution to ensure timely completion according to customer expectations.'
      ],
    },
  ],
    projects: [
    {
      title: 'Cinnamon – A Traditional Wear Collection',
      year: '2024–2025',
      detail: 'Traditional wear inspired by cinnamon-stick colours and mandala art, featuring Aari work and fabric painting.',
    },
    {
      title: 'Freelance Creative Works',
      year: '2025–2026',
      detail: 'Independent design and handcraft work, done from home.',
      points: ['Art work', 'Dress art & design', 'Aari work', 'Embroidery work', 'Pencil art'],
    },
  ],
  skills: [
    { title: 'Design', items: ['Fashion Designing', 'Garment Draping', 'Outfit Styling'] },
    { title: 'Craft', items: ['Aari Work', 'Fabric Painting', 'Jewellery Selection & Making'] },
    { title: 'Art & Beauty', items: ['Mehndi Art', 'Portrait Drawing', 'Nail Art', 'Basic Makeup'] },
  ],
  interests: ['Traditional Wear', 'Bridal Wear', 'Fabric Painting', 'Mandala Art', 'Garment Draping', 'Creative Outfit Development'],
  certifications: ['Diploma in Fashion Designing – DreamZone Institute'],
  objective:
    'To grow as a creative and skilled Fashion Designer by conceptualizing and developing unique, elegant and innovative garment designs. Passionate about exploring textile art, experimenting with fabrics and techniques, and continuously enhancing skills in fashion illustration, embroidery and garment construction.',
  stats: [
    { v: '2+', k: 'Year Exp.' },
    { v: '10+', k: 'Skills' },
    { v: '2', k: 'Collection' },
  ],
  downloadName: 'Kaviyazhini_Resume.pdf',
};

/** THE FULL STORY — a designed resume preview plus view / download actions. */
export default function ResumeSection({ onView }) {
  return (
    <>
      <SectionHeading kicker="The screenplay" title="The Full Story" />
      <div className="gutter grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 60, rotateX: 10 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 1.1, ease: EASE }}
          style={{ transformPerspective: 1600 }}
        >
          <CollapsibleSheet />
        </motion.div>

        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="font-serif text-3xl italic leading-tight text-bone">My journey, on one page.</p>
          <p className="mt-3 text-sm leading-relaxed text-mist">
            My training, bridal boutique experience, freelance work and skills, on one page. View it here or download a copy.
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <Magnetic className="w-full">
              <button
                type="button"
                data-cursor="view"
                onClick={onView}
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-bone px-6 text-[15px] font-bold text-ink transition hover:bg-white"
              >
                ▶ View Resume
              </button>
            </Magnetic>
            <Magnetic className="w-full">
              <a
                href={profile.resumePdf}
                download={STORY.downloadName}
                data-cursor="link"
                className="glass flex min-h-12 w-full items-center justify-center gap-2 rounded-md px-6 text-[15px] font-semibold text-bone transition hover:bg-white/15"
              >
                ⤓ Download Resume
              </a>
            </Magnetic>
          </div>
          <dl className="mt-8 grid grid-cols-3 gap-px overflow-hidden rounded-xl bg-white/10 text-center">
            {STORY.stats.map((s) => (
              <div key={s.k} className="bg-ink-2 px-2 py-4">
                <dd className="font-display text-3xl leading-none text-bone">{s.v}</dd>
                <dt className="mt-1 text-[10px] font-bold uppercase tracking-[0.2em] text-smoke">{s.k}</dt>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </>
  );
}

/** On phones the sheet starts as a teaser so the page keeps its pace; desktop shows it in full. */
function CollapsibleSheet() {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <div className={`overflow-hidden transition-[max-height] duration-700 ease-[var(--ease-cine)] md:max-h-none ${open ? 'max-h-[4000px]' : 'max-h-[560px]'}`}>
        <ResumeSheet />
      </div>
      {!open && (
        <div className="absolute inset-x-0 bottom-0 flex h-48 items-end justify-center rounded-b-2xl bg-gradient-to-t from-ink via-ink/85 to-transparent pb-4 md:hidden">
          <button type="button" onClick={() => setOpen(true)} className="glass min-h-11 rounded-full px-5 text-sm font-semibold text-bone">
            Read the full story ↓
          </button>
        </div>
      )}
    </div>
  );
}

function H({ children }) {
  return <h4 className="mb-3 mt-7 border-b border-white/10 pb-1.5 text-[10px] font-bold uppercase tracking-[0.3em] text-crimson-2 first:mt-0">{children}</h4>;
}

export function ResumeSheet() {
  return (
    <article className="relative overflow-hidden rounded-2xl bg-[linear-gradient(180deg,#121218,#0c0c11)] p-6 ring-1 ring-white/10 sm:p-10">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-crimson-2/70 to-transparent" />
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <p className="text-[10px] font-bold tracking-[0.34em] text-smoke">STARRING</p>
          <h3 className="mt-1 font-display text-[clamp(1.9rem,4.4vw,3.2rem)] leading-[0.9] tracking-wide text-bone">{STORY.name}</h3>
        </div>
        <div className="text-xs leading-relaxed text-mist sm:text-right">
          <a href={`mailto:${STORY.email}`} className="block hover:text-bone">
            {STORY.email}
          </a>
          <a href={STORY.linkedin} target="_blank" rel="noreferrer" className="hover:text-bone">
            LinkedIn ↗
          </a>
          {' · '}
          <a href={STORY.github} target="_blank" rel="noreferrer" className="hover:text-bone">
            GitHub ↗
          </a>
        </div>
      </header>

      <div className="grid gap-x-10 md:grid-cols-[1.4fr_1fr]">
        <div>
          <H>Education</H>
          {STORY.education.map((e) => (
            <div key={e.school} className="mb-4">
              <div className="flex flex-wrap justify-between gap-x-3">
                <p className="text-sm font-semibold text-bone">{e.place ? `${e.school}, ${e.place}` : e.school}</p>
                {e.period && <p className="text-xs text-smoke">{e.period}</p>}
              </div>
              <p className="text-xs text-mist">{e.degree}</p>
            </div>
          ))}

          <H>Work Experience</H>
          {STORY.experience.map((x) => (
            <div key={x.company} className="mb-8 last:mb-0">
              <div className="flex flex-wrap justify-between gap-x-3">
                <p className="text-sm font-semibold text-bone">
                  {x.company} — {x.role}
                </p>
                <p className="text-xs text-smoke">{x.period}</p>
              </div>
              <ul className="mt-2 space-y-1.5">
                {x.points.map((p) => (
                  <li key={p} className="flex gap-2 text-xs leading-relaxed text-mist">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-crimson-2" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <H>Projects</H>
          {STORY.projects.map((p) => (
            <div key={p.title} className="mb-6 last:mb-0">
              <div className="flex flex-wrap justify-between gap-x-3">
                <p className="text-sm font-semibold text-bone">{p.title}</p>
                <p className="text-xs text-smoke">{p.year}</p>
              </div>
              <p className="text-xs text-mist">{p.detail}</p>
              {p.points && (
  <ul className="mt-2 grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-3">
    {p.points.map((pt) => (
      <li key={pt} className="flex gap-2 text-xs leading-relaxed text-mist">
        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-crimson-2" />
        {pt}
      </li>
    ))}
  </ul>
)}
            </div>
          ))}
        </div>

        <div>
          <H>Skills</H>
          <div className="space-y-2">
            {STORY.skills.map((c) => (
              <p key={c.title} className="text-xs leading-relaxed text-mist">
                <span className="font-semibold text-bone">{c.title}: </span>
                {c.items.join(', ')}
              </p>
            ))}
          </div>

          <H>Areas of Interest</H>
          <p className="text-xs leading-relaxed text-mist">{STORY.interests.join(', ')}</p>

          <H>Certifications</H>
          <ul className="space-y-1.5">
            {STORY.certifications.map((c) => (
              <li key={c} className="text-xs leading-relaxed text-mist">
                {c}
              </li>
            ))}
          </ul>

          <H>Career Objective</H>
          <p className="text-xs leading-relaxed text-mist">{STORY.objective}</p>
        </div>
      </div>
    </article>
  );
}