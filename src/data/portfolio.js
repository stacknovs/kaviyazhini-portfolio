/**
 * Site data for Kaviyazhini's portfolio.
 * The site only reads two things from here: the portrait photo and the resume PDF.
 * Both files live in /public/assets. BASE_URL keeps the paths correct when the site is
 * hosted in a sub-folder (GitHub Pages: /kaviyazhini-portfolio/).
 */
const A = `${import.meta.env.BASE_URL}assets/`;

export const profile = {
  displayName: 'Kaviyazhini',
  firstName: 'KAVIYAZHINI',
  role: 'Fashion Designer',
  resumePdf: `${A}Kaviyazhini_M_Resume.pdf`,
    portrait: {
    src: `${A}pic-1100.webp`,
    srcSet: `${A}pic-600.webp 600w, ${A}pic-1100.webp 1100w`,
    alt: 'Kaviyazhini M, fashion designer from Tamil Nadu',
  },
};