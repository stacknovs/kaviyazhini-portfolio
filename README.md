# Kaviyazhini M. — Portfolio

A cinematic portfolio for **Kaviyazhini M.**, fashion designer (bridal wear, traditional wear, Aari work, fabric painting).

Built with React, Vite, Tailwind CSS, Framer Motion and Lenis.

## Run

```bash
npm install
npm run dev      # development
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Where to edit the content

| To change… | File → constant |
| --- | --- |
| Home page text | `src/components/Hero.jsx` → `HERO` |
| About | `src/components/About.jsx` → `ABOUT` |
| Top Picks | `src/components/TopPicks.jsx` → `PICKS` |
| Skills | `src/components/Skills.jsx` → `SKILL_CATEGORIES` |
| Experience (The Full Story) | `src/components/ResumeViewer.jsx` → `STORY` |
| Projects (Cinnamon collection) | `src/components/Originals.jsx` → `COLLECTION`, `CHAPTERS` |
| Services | `src/components/Achievements.jsx` → `SERVICES` |
| Contact links | `src/components/FinalCTA.jsx` → `CONTACT` |
| Intro text | `src/components/OpeningSequence.jsx` |
| Photo and resume | `public/assets/pic-1100.webp`, `public/assets/pic-600.webp`, `public/assets/Kaviyazhini_M_Resume.pdf` (paths in `src/data/portfolio.js`) |

## Deploy (GitHub Pages)

`vite.config.js` uses `base: '/kaviyazhini-portfolio/'`. Pushing to `main` deploys through `.github/workflows/deploy.yml`.